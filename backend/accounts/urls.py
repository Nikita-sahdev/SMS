from django.urls import path
from . import views

urlpatterns = [
    path('login/', views.login_user, name='login'),
    path('profile/', views.user_profile, name='profile'),
]