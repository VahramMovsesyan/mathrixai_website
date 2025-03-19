from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User
from django.core.mail import send_mail
from django.conf import settings

from rest_framework.response import Response
from rest_framework import status

from django.views.generic import TemplateView
from rest_framework.views import APIView

from .serializer import (
    UserSerializer,
    LoginSerializer,
    BlogSerializer,
    CareerSerializer,
    ContactSerializer
)
from .models import Blog, Career


class IndexView(TemplateView):
    template_name = 'base/index.html'


class LoginAPIView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)

        if not serializer.is_valid():
            return Response({"error": serializer.errors}, status=status.HTTP_400_BAD_REQUEST)

        email = serializer.validated_data['email']
        password = serializer.validated_data['password']
        remember = serializer.validated_data['remember']

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response(
                {"error": {"email": "User doesn't exist"}},
                status=status.HTTP_404_NOT_FOUND
            )

        user = authenticate(username=user.username, password=password)

        if user is not None:
            login(request, user)

            if remember:
                request.session.set_expiry(1209600)  # 2 weeks
            else:
                request.session.set_expiry(0)  # expires on browser close

            user_data = UserSerializer(user).data
            return Response({"success": user_data}, status=status.HTTP_200_OK)
        else:
            return Response(
                {"error": {"password": "Password is incorrect"}},
                status=status.HTTP_400_BAD_REQUEST
            )


class ProtectedAPIView(APIView):
    def get(self, request):
        if request.user.is_authenticated:
            serializer = UserSerializer(request.user)
            return Response({"success": serializer.data}, status=200)
        else:
            return Response({"error": "Unauthorized"}, status=401)


class BlogAPIView(APIView):
    def get(self, request):
        blogs = Blog.objects.all()
        serializer = BlogSerializer(blogs, many=True, context={'request': request})
        return Response({"success": serializer.data}, status=status.HTTP_200_OK)

    def post(self, request):
        data = request.data.copy()

        tags = data.get('tags', '[]')
        if isinstance(tags, str):
            import json
            data['tags'] = json.loads(tags)

        serializer = BlogSerializer(data=data, context={'request': request})

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class CareerAPIView(APIView):
    def get(self, request):
        careers = Career.objects.all()
        serializer = CareerSerializer(careers, many=True)
        return Response({"success": serializer.data}, status=status.HTTP_200_OK)

    def post(self, request):
        serializer = CareerSerializer(data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# TODO: Complete view after creating model
# class ContactAPIView(APIView):
#     def post(self, request):
#         serializer = ContactSerializer(data=request.data)
#
#         if serializer.is_valid():
#             full_name = serializer.validated_data['full_name']
#             email = serializer.validated_data['email']
#             message = serializer.validated_data['message']
#
#             return Response({"success": "Message sent successfully"}, status=status.HTTP_200_OK)
#
#         return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)