# Braymont Asset Group Website (Portfolio Edition)

A modern **client-facing corporate website** built for an investment group, designed to showcase services clearly, establish trust quickly, and convert visitors into qualified inquiries.

This project is now documented as a portfolio-ready case study for Upwork and direct client presentations.

---

## Why this project works for clients

- **Professional first impression** with a premium visual style and clear page hierarchy.
- **Conversion-focused UX**: homepage CTAs and contact flow guide visitors toward consultation requests.
- **Business-ready contact pipeline**: quote requests are stored in the database and can trigger email notifications.
- **Scalable architecture** with a React frontend and Django backend API.

---

## Core Features

### Frontend (React + Vite + Tailwind + Framer Motion)
- Multi-page experience via React Router:
  - Home
  - About
  - Services
  - Real Estate
  - Contact
  - Impressum
- Sticky responsive navigation with active page state.
- Animated hero section with strong calls-to-action.
- Branded service and trust-building sections.
- Contact/consultation form with user feedback states:
  - Sending
  - Success
  - Error
- Configurable API URL via `VITE_API_BASE_URL`.

### Backend (Django)
- Contact endpoints:
  - `POST /api/contact/send/`
  - `POST /api/contact/request/`
- Persists quote requests (`QuoteRequest`) in DB.
- Sends email notifications through SMTP settings.

---

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, Lucide icons
- **Backend:** Django
- **Data:** MySQL (production config), SQLite file present for local artifact
- **Email:** SMTP via Django `send_mail`

---

## Project Structure

```text
Braymont-Website/
├── frontend/            # React app (UI/UX, pages, components)
├── backend/             # Django app (APIs, models, settings)
└── README.md            # This portfolio/client-facing overview
```

---

## Local Setup

### 1) Frontend

```bash
cd frontend
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Optional environment variable (`frontend/.env`):

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 2) Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

> Note: Django settings are configured through environment variables using `python-decouple` (`SECRET_KEY`, DB credentials, email settings, etc.).

---

## Deployment Notes

- Frontend can be deployed to static hosts (or integrated with Django template/static serving).
- Backend should be deployed on a Python-capable host with:
  - environment variables configured,
  - SMTP credentials,
  - production database.
- CORS and allowed hosts must be configured for your production domains.

---

## Upwork / Client Pitch Snippet

Use this directly in your portfolio listing:

> Built a high-end corporate website for an investment brand with a conversion-first UX, responsive design, animated storytelling sections, and a full quote-request pipeline (React + Django). Implemented clear CTAs, mobile-friendly navigation, and backend-powered inquiry handling for lead capture and business follow-up.

---

## Next Enhancements (for even stronger client value)

- Add analytics (GA4 / Plausible) with funnel tracking.
- Add CMS-backed content editing for non-technical teams.
- Add automated email templates and CRM integration (HubSpot/Zoho).
- Add SEO schema, OG metadata, and performance audits.
