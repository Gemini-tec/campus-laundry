from rest_framework import permissions, viewsets

from .models import LaundryPackage, Order
from .serializers import LaundryPackageSerializer, OrderSerializer


class LaundryPackageViewSet(viewsets.ModelViewSet):
    queryset = LaundryPackage.objects.filter(is_active=True)
    serializer_class = LaundryPackageSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        if user.is_staff:
            return Order.objects.all()

        return Order.objects.filter(customer=user)

    def get_permissions(self):
        if self.action in ["update", "partial_update", "destroy"]:
            return [permissions.IsAdminUser()]

        return [permissions.IsAuthenticated()]

    def perform_create(self, serializer):
        package = serializer.validated_data["package"]
        quantity = serializer.validated_data["quantity"]

        total_price = package.price * quantity

        serializer.save(
            customer=self.request.user,
            total_price=total_price,
        )