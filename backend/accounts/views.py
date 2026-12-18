from django.contrib.auth.models import User
from rest_framework import permissions, viewsets

from .models import CustomerProfile
from .serializers import CustomerProfileSerializer, UserSerializer


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return User.objects.all()

        return User.objects.filter(id=user.id)


class CustomerProfileViewSet(viewsets.ModelViewSet):
    serializer_class = CustomerProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return CustomerProfile.objects.all()

        return CustomerProfile.objects.filter(user=user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)