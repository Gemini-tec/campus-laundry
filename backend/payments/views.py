from decimal import Decimal, InvalidOperation

from django.utils import timezone
from rest_framework import permissions, status, viewsets
from rest_framework.exceptions import PermissionDenied
from rest_framework.response import Response
from rest_framework.views import APIView

from laundry.models import Order

from .models import Payment
from .mpesa import MpesaError, MpesaService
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

        if (
            not self.request.user.is_staff
            and order.customer != self.request.user
        ):
            raise PermissionDenied(
                "You can only make payments for your own orders."
            )

        serializer.save()


class MpesaSTKPushView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        order_id = request.data.get("order_id")
        phone_number = request.data.get("phone_number")

        if not order_id:
            return Response(
                {"detail": "order_id is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not phone_number:
            return Response(
                {"detail": "phone_number is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            order = Order.objects.get(
                id=order_id,
                customer=request.user,
            )
        except Order.DoesNotExist:
            return Response(
                {"detail": "Order not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        if order.status in [
            Order.Status.CANCELLED,
            Order.Status.REJECTED,
        ]:
            return Response(
                {
                    "detail": (
                        "This order cannot be paid because "
                        f"its status is '{order.get_status_display()}'."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            amount = Decimal(order.total_price)
        except (InvalidOperation, TypeError):
            return Response(
                {"detail": "Invalid order amount."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if amount <= 0:
            return Response(
                {"detail": "Order amount must be greater than zero."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        payment = Payment.objects.create(
            order=order,
            amount=amount,
            method=Payment.Method.MPESA,
            status=Payment.Status.PENDING,
            notes="M-Pesa STK Push initiated.",
        )

        try:
            mpesa = MpesaService()

            result = mpesa.stk_push(
                phone_number=phone_number,
                amount=amount,
                account_reference=f"ORDER-{order.id}",
                transaction_description=(
                    f"Campus Laundry Order #{order.id}"
                ),
            )

        except MpesaError as exc:
            payment.status = Payment.Status.FAILED
            payment.notes = str(exc)
            payment.save(
                update_fields=[
                    "status",
                    "notes",
                    "updated_at",
                ]
            )

            return Response(
                {
                    "detail": str(exc),
                    "payment_id": payment.id,
                },
                status=status.HTTP_502_BAD_GATEWAY,
            )

        payment.merchant_request_id = result.get(
            "MerchantRequestID",
            "",
        )

        payment.checkout_request_id = result.get(
            "CheckoutRequestID",
            "",
        )

        payment.notes = (
            "M-Pesa STK Push sent successfully."
        )

        payment.save(
            update_fields=[
                "merchant_request_id",
                "checkout_request_id",
                "notes",
                "updated_at",
            ]
        )

        return Response(
            {
                "message": "STK Push sent successfully.",
                "payment_id": payment.id,
                "order_id": order.id,
                "merchant_request_id": (
                    payment.merchant_request_id
                ),
                "checkout_request_id": (
                    payment.checkout_request_id
                ),
                "customer_message": result.get(
                    "CustomerMessage"
                ),
            },
            status=status.HTTP_200_OK,
        )


class MpesaCallbackView(APIView):
    authentication_classes = []
    permission_classes = []

    def post(self, request):
        stk_callback = (
            request.data
            .get("Body", {})
            .get("stkCallback", {})
        )

        checkout_request_id = stk_callback.get(
            "CheckoutRequestID"
        )

        result_code = stk_callback.get("ResultCode")

        if not checkout_request_id:
            return Response(
                {
                    "ResultCode": 0,
                    "ResultDesc": "Accepted.",
                },
                status=status.HTTP_200_OK,
            )

        payment = Payment.objects.filter(
            checkout_request_id=checkout_request_id
        ).first()

        if not payment:
            return Response(
                {
                    "ResultCode": 0,
                    "ResultDesc": "Accepted.",
                },
                status=status.HTTP_200_OK,
            )

        if result_code == 0:
            callback_metadata = stk_callback.get(
                "CallbackMetadata",
                {},
            )

            items = callback_metadata.get("Item", [])

            metadata = {}

            for item in items:
                name = item.get("Name")
                value = item.get("Value")

                if name:
                    metadata[name] = value

            payment.status = Payment.Status.COMPLETED

            payment.mpesa_reference = metadata.get(
                "MpesaReceiptNumber",
                "",
            )

            payment.transaction_date = timezone.now()

            payment.notes = (
                "M-Pesa payment completed successfully."
            )

            payment.save(
                update_fields=[
                    "status",
                    "mpesa_reference",
                    "transaction_date",
                    "notes",
                    "updated_at",
                ]
            )

        else:
            result_desc = stk_callback.get(
                "ResultDesc",
                "M-Pesa payment failed.",
            )

            payment.status = Payment.Status.FAILED

            payment.notes = (
                f"M-Pesa payment failed. "
                f"Code: {result_code}. "
                f"Description: {result_desc}"
            )

            payment.save(
                update_fields=[
                    "status",
                    "notes",
                    "updated_at",
                ]
            )

        return Response(
            {
                "ResultCode": 0,
                "ResultDesc": "Accepted.",
            },
            status=status.HTTP_200_OK,
        )