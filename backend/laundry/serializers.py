from rest_framework import serializers

from .models import LaundryPackage, Order


class LaundryPackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = LaundryPackage
        fields = "__all__"


class OrderSerializer(serializers.ModelSerializer):
    customer = serializers.ReadOnlyField(source="customer.username")

    class Meta:
        model = Order
        fields = "__all__"
        read_only_fields = (
            "customer",
            "total_price",
            "status",
            "admin_notes",
            "created_at",
            "updated_at",
        )