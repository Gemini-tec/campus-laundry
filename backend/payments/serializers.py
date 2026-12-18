from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = "__all__"

        read_only_fields = (
            "amount",
            "status",
            "merchant_request_id",
            "checkout_request_id",
            "mpesa_reference",
            "transaction_date",
            "notes",
            "created_at",
            "updated_at",
        )