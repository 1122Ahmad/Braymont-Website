from django.contrib import admin
from .models import QuoteRequest

@admin.register(QuoteRequest)
class QuoteRequestAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "email", "area_size", "budget", "processed", "created_at")
    list_filter = ("processed", "created_at")
    search_fields = ("name", "email", "area_size", "budget", "message")
    ordering = ("-created_at",)
