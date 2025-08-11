# Simad Portfolio — React + Bootstrap + Node

## Dev
1. Backend
   ```bash
   cd server
   npm install
   cp .env.example .env
   npm run dev
   ```
2. Frontend
   ```bash
   cd client
   npm install
   npm run dev
   ```

Or from project root (uses workspaces & concurrently):
```bash
npm install
npm run dev
```

## Configure
- Put your **resume.pdf** in `server/public/`.
- Replace phone in `client/src/components/WhatsAppFab.jsx`.
- Replace images in `client/src/assets/` with real `profile_light.jpg` and `profile_dark.jpg`.
- Optionally set `VITE_API_BASE` in `client/.env` to your deployed API.
