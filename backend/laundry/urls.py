from rest_framework.routers import DefaultRouter

from .views import LaundryPackageViewSet, OrderViewSet


router = DefaultRouter()

router.register("packages", LaundryPackageViewSet, basename="laundry-package")
router.register("orders", OrderViewSet, basename="order")

urlpatterns = router.urls