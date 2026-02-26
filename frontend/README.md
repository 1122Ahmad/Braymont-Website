# Braymont Frontend

Frontend application for the Braymont Asset Group corporate website.

## Highlights

- Built with **React + Vite**
- Styled using **Tailwind CSS**
- Motion and transitions using **Framer Motion**
- Route-based pages via **React Router**
- Client inquiry form connected to backend API

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Environment

Create `frontend/.env` if needed:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

If unset, the contact form defaults to `http://127.0.0.1:8000`.

## Recommended Production Checklist

- Set `VITE_API_BASE_URL` to your live backend domain.
- Ensure backend CORS allows the deployed frontend domain.
- Validate form submission and status handling in production.
