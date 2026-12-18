from django.contrib import admin

from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "order",
        "amount",
        "method",
        "status",
        "mpesa_reference",
        "created_at",
    )

    list_filter = (
        "method",
        "status",
    )

    search_fields = (
        "mpesa_reference",
        "order__id",
        "order__customer__username",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )