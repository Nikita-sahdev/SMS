from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    class Role(models.TextChoices):
        SUPER_ADMIN = "SUPER_ADMIN", "Super Admin",
        PRINCIPL = "PRINCIPAL", "Principal",
        TEACHER = "TEACHER", "Teacher",
        STUDENT = "STUDENT", "Student",
        PARENT = "PARENT", "Parent",
        STAFF = "STAFF", "Staff"

    role = models.CharField(
        max_length = 20,
        choices = Role.choices,
        default = Role.STAFF
    )

    def __str__(self):
        return self.username


