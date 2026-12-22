# JobTrack repository guidance

- This repository contains a JavaScript Vite/React frontend in `frontend/` and an Express/Mongoose backend in `backend/`.
- Keep API persistence and business logic in backend controllers/models; use `frontend/src/services/applicationService.js` for browser API calls.
- Do not add mock application records or hardcoded dashboard counts. Application data and statistics must come from MongoDB through the API.
- Preserve the API response envelope (`success`, `data`, `message`) and user-safe validation/error responses.
- Use environment variables for MongoDB, API origin, and port configuration. Never commit `.env` files or credentials.
- Verify backend changes with `npm test`; verify frontend changes with `npm run lint` and `npm run build`.
- Code0 development notes in the README must record only sessions and verification that actually occurred.
