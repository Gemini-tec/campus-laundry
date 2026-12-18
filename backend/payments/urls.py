from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import (
    MpesaCallbackView,
    MpesaSTKPushView,
    PaymentViewSet,
)


router = DefaultRouter()

router.register(
    "payments",
    PaymentViewSet,
    basename="payment",
)

urlpatterns = [
    path(
        "mpesa/stk-push/",
        MpesaSTKPushView.as_view(),
        name="mpesa-stk-push",
    ),
    path(
        "mpesa/callback/",
        MpesaCallbackView.as_view(),
        name="mpesa-callback",
    ),
]

urlpatterns += router.urls