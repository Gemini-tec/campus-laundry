from django.contrib.auth.models import User
from django.db import models


class CustomerProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE,
        related_name="profile",
    )

    phone_number = models.CharField(max_length=20)

    hostel = models.CharField(max_length=150, blank=True)

    room_number = models.CharField(max_length=50, blank=True)

    address = models.CharField(max_length=255, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - Profile"