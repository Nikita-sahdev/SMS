
from django.contrib.auth import authenticate
from rest_framework.decorators import (api_view,permission_classes)
from rest_framework.response import Response
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated

from .serializers import UserSerializer

@api_view(['POST'])
@permission_classes([])
def login_user(request):

    username = request.data.get('username')
    password = request.data.get('password')

    user = authenticate(
        username=username,
        password=password
    )

    if user is not None and user.is_active:

        refresh = RefreshToken.for_user(user)

        return Response({
            'message': 'Login Successful',
            'username': user.username,
            'role': user.role,
            'access': str(refresh.access_token),
            'refresh': str(refresh)
        }, status=status.HTTP_200_OK)

    return Response({
        'error': 'Invalid username or password'
    }, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_profile(request):

    serializer = UserSerializer(request.user)

    return Response(serializer.data)
