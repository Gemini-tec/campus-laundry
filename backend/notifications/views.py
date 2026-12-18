from rest_framework import permissions, viewsets
from rest_framework.exceptions import PermissionDenied

from .models import Notification
from .serializers import NotificationSerializer


class NotificationViewSet(viewsets.ModelViewSet):
    serializer_class = NotificationSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Notification.objects.all()

        return Notification.objects.filter(customer=user)

    def perform_create(self, serializer):
        customer = serializer.validated_data["customer"]

        if not self.request.user.is_staff and customer != self.request.user:
            raise PermissionDenied(
                "You can only create notifications for yourself."
            )

        serializer.save()