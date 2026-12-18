from rest_framework import permissions, viewsets
from rest_framework.exceptions import PermissionDenied

from .models import Payment
from .serializers import PaymentSerializer


class PaymentViewSet(viewsets.ModelViewSet):
    serializer_class = PaymentSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Payment.objects.all()

        return Payment.objects.filter(order__customer=user)

    def perform_create(self, serializer):
        order = serializer.validated_data["order"]

        if not self.request.user.is_staff and order.customer != self.request.user:
            raise PermissionDenied(
                "You can only make payments for your own orders."
            )

        serializer.save()