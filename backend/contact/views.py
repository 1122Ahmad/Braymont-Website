import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail
from django.conf import settings
from .models import QuoteRequest

# --- For the original contact form (already working earlier) ---
@csrf_exempt
def contact_view(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    data = json.loads(request.body.decode("utf-8"))
    name = data.get("name", "")
    email = data.get("email", "")
    subject = data.get("subject", "")
    message = data.get("message", "")

    body = f"From: {name} <{email}>\n\n{message}"

    send_mail(
        subject=subject,
        message=body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.COMPANY_CONTACT_EMAIL],
        fail_silently=False,
    )

    return JsonResponse({"message": "Email sent successfully!"})


# --- For the new Request Quote form ---
@csrf_exempt
def request_quote(request):
    if request.method != "POST":
        return JsonResponse({"error": "Invalid request method"}, status=405)

    try:
        payload = json.loads(request.body.decode("utf-8"))
    except Exception:
        return JsonResponse({"error": "Invalid JSON"}, status=400)

    name = payload.get("name", "").strip()
    email = payload.get("email", "").strip()
    area_size = payload.get("area_size", "").strip() or payload.get("areaSize", "").strip()
    budget = payload.get("budget", "").strip()
    message = payload.get("message", "").strip()

    if not (name and email):
        return JsonResponse({"error": "Name and email are required."}, status=400)

    # Save to DB
    quote = QuoteRequest.objects.create(
        name=name, email=email, area_size=area_size, budget=budget, message=message
    )

    body = (
        f"New Quote Request\n\n"
        f"Name: {name}\n"
        f"Email: {email}\n"
        f"Area Size: {area_size}\n"
        f"Budget: {budget}\n\n"
        f"Message:\n{message}\n\n"
        f"Quote ID: {quote.id}\n"
        f"Received: {quote.created_at}"
    )

    send_mail(
        subject=f"New Quote Request from {name}",
        message=body,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=[settings.COMPANY_CONTACT_EMAIL],
        fail_silently=False,
    )

    return JsonResponse({"status": "success", "message": "Quote request sent successfully!"})
