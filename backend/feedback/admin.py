from django.contrib import admin

from .models import Feedback


@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "order",
        "rating",
        "created_at",
    )

    list_filter = (
        "rating",
    )

    search_fields = (
        "order__id",
        "order__customer__username",
        "comment",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )