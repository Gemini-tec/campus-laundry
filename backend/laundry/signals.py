from django.db.models.signals import pre_save
from django.dispatch import receiver

from .models import Order
from notifications.models import Notification


@receiver(pre_save, sender=Order)
def create_order_status_notification(sender, instance, **kwargs):
    if not instance.pk:
        return

    try:
        previous_order = Order.objects.get(pk=instance.pk)
    except Order.DoesNotExist:
        return

    if previous_order.status == instance.status:
        return

    status_messages = {
        Order.Status.ACCEPTED: (
            "Order Accepted",
            f"Your laundry order #{instance.id} has been accepted.",
        ),
        Order.Status.PICKED_UP: (
            "Laundry Picked Up",
            f"Your laundry order #{instance.id} has been picked up.",
        ),
        Order.Status.WASHING: (
            "Laundry Washing",
            f"Your laundry order #{instance.id} is now being washed.",
        ),
        Order.Status.READY: (
            "Laundry Ready",
            f"Your laundry order #{instance.id} is ready.",
        ),
        Order.Status.OUT_FOR_DELIVERY: (
            "Out for Delivery",
            f"Your laundry order #{instance.id} is out for delivery.",
        ),
        Order.Status.DELIVERED: (
            "Order Delivered",
            f"Your laundry order #{instance.id} has been delivered.",
        ),
        Order.Status.REJECTED: (
            "Order Rejected",
            f"Your laundry order #{instance.id} has been rejected.",
        ),
        Order.Status.CANCELLED: (
            "Order Cancelled",
            f"Your laundry order #{instance.id} has been cancelled.",
        ),
    }

    notification_data = status_messages.get(instance.status)

    if notification_data:
        title, message = notification_data

        Notification.objects.create(
            customer=instance.customer,
            order=instance,
            title=title,
            message=message,
        )