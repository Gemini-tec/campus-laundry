from django.urls import path
from rest_framework.routers import DefaultRouter
from .csrf_views import CSRFTokenView

from .auth_views import (
    CurrentUserView,
    LoginView,
    LogoutView,
    RegisterView,
)
from .views import CustomerProfileViewSet, UserViewSet


router = DefaultRouter()

router.register("users", UserViewSet, basename="user")
router.register(
    "profiles",
    CustomerProfileViewSet,
    basename="customer-profile",
)


urlpatterns = [
    path("csrf/", CSRFTokenView.as_view(), name="csrf"),
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
]

urlpatterns += router.urls