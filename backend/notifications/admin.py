from django.contrib import admin

from .models import Notification


@admin.register(Notification)
class NotificationAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "customer",
        "order",
        "title",
        "is_read",
        "created_at",
    )

    list_filter = (
        "is_read",
        "created_at",
    )

    search_fields = (
        "customer__username",
        "customer__first_name",
        "customer__last_name",
        "title",
        "message",
    )

    readonly_fields = (
        "created_at",
    )