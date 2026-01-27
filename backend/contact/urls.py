from django.urls import path
from . import views

urlpatterns = [
    path("send/", views.contact_view, name="contact_view"),
    path("request/", views.request_quote, name="request_quote"),
]
