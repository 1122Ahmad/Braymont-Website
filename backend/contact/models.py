from django.db import models

class QuoteRequest(models.Model):
    name = models.CharField(max_length=255)
    email = models.EmailField()
    area_size = models.CharField(max_length=100, blank=True)   
    budget = models.CharField(max_length=100, blank=True)      
    message = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    processed = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} — {self.email} ({self.created_at:%Y-%m-%d %H:%M})"
