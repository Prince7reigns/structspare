# StructSpare Client

React, Vite, and Tailwind CSS frontend for StructSpare.

## Local Development

From the `client` directory, install dependencies and create the local API URL configuration:

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Set `VITE_API_URL` in `.env` to the backend API base URL. The example uses `http://localhost:3000/api/v1`.

## Checks

```powershell
npm run lint
npm run build
```
