from django.db import models

class EmploymentTypes(models.TextChoices):
    FULL_TIME = 'FULL_TIME', 'Full Time'
    HALF_TIME = 'HALF_TIME', 'Half Time'
    CONTACT = 'CONTACT', 'Contact'
    REMOTE = 'REMOTE', 'Remote'

class Career(models.Model):
    title = models.CharField(max_length=100)
    responsibilities = models.JSONField()
    requirements = models.JSONField()
    employment_type = models.CharField(
        max_length=20,
        choices=EmploymentTypes.choices
    )
    location = models.CharField(max_length=255)
    deadline = models.DateField()

    def __str__(self):
        return self.title

class Blog(models.Model):
    title = models.CharField(max_length=100)
    description = models.TextField(max_length=1000)
    date = models.DateField()
    image = models.ImageField(upload_to='blog/', null=True, blank=True)
    section = models.CharField(max_length=255, null=True, blank=True)
    tags = models.JSONField(null=True, blank=True)

    def __str__(self):
        return self.title

    @property
    def imagePath(self):
        if self.image:
            return self.image.url
        return None
