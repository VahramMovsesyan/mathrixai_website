from django.contrib.auth import authenticate, login
from django.contrib.auth.models import User

from rest_framework.response import Response
from rest_framework import status

from django.views.generic import TemplateView
from rest_framework.views import APIView
from .serializer import UserSerializer, LoginSerializer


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

