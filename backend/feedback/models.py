from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models


class Feedback(models.Model):

    order = models.OneToOneField(
        "laundry.Order",
        on_delete=models.CASCADE,
        related_name="feedback",
    )

    rating = models.PositiveSmallIntegerField(
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5),
        ]
    )

    comment = models.TextField(blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"Feedback for Order #{self.order_id} - {self.rating}/5"