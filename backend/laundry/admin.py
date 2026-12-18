from django.contrib import admin

from .models import LaundryPackage, Order


@admin.register(LaundryPackage)
class LaundryPackageAdmin(admin.ModelAdmin):
    list_display = ("name", "price", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("name",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer",
        "package",
        "quantity",
        "service_type",
        "total_price",
        "status",
        "created_at",
    )

    list_filter = (
        "status",
        "service_type",
        "package",
    )

    search_fields = (
        "customer__username",
        "customer__first_name",
        "customer__last_name",
        "location",
        "hostel",
        "room_number",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )