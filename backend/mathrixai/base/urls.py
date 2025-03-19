from django.urls import path, re_path
from . import views

urlpatterns = [
    re_path(r'^.*$', views.IndexView.as_view(), name='index'), # Front-end

    path('api/auth/login/', views.LoginAPIView.as_view(), name='login'),
    path('api/auth/protected/', views.ProtectedAPIView.as_view(), name='protected'),

    path('api/blog/', views.BlogAPIView.as_view(), name='blog-api'),
    path('api/career/', views.CareerAPIView.as_view(), name='career-api'),
    path('api/contact/', views.ContactAPIView.as_view(), name='contact-api'),

]