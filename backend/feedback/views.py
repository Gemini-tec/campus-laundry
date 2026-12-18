from rest_framework import permissions, viewsets
from rest_framework.exceptions import PermissionDenied

from .models import Feedback
from .serializers import FeedbackSerializer


class FeedbackViewSet(viewsets.ModelViewSet):
    serializer_class = FeedbackSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Feedback.objects.all()

        return Feedback.objects.filter(order__customer=user)

    def perform_create(self, serializer):
        order = serializer.validated_data["order"]

        if order.customer != self.request.user:
            raise PermissionDenied(
                "You can only submit feedback for your own order."
            )

        if order.status != "delivered":
            raise PermissionDenied(
                "Feedback can only be submitted after the order is delivered."
            )

        serializer.save()