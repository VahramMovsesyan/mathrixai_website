from django.urls import path, re_path
from . import views

urlpatterns = [
    re_path(r'^.*$', views.IndexView.as_view(), name='index'), # Front-end

    path('api/auth/login/', views.LoginAPIView.as_view(), name='login'),
    path('api/auth/protected/', views.ProtectedAPIView.as_view(), name='protected'),
]