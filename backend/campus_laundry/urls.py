from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/accounts/", include("accounts.urls")),
    path("api/laundry/", include("laundry.urls")),
    path("api/payments/", include("payments.urls")),
    path("api/feedback/", include("feedback.urls")),
    path("api/notifications/", include("notifications.urls")),
]