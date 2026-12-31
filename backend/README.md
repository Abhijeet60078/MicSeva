# MICSEVA backend (Express + MongoDB)

Needs Node 22.9 or newer, and MongoDB (local or Atlas).

```
cd backend
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run seed             # loads the demo schemes
npm run dev              # http://localhost:5000
```

## Endpoints (all under /api)

| Method | Path | Purpose |
|---|---|---|
| GET | /health | Server check |
| GET | /schemes?cat=&q= | List and search schemes |
| GET | /schemes/:id | One scheme |
| POST | /eligibility | `{ "age": 30, "job": "Farmer" }` |
| POST | /assistant | `{ "text": "farm help", "lang": "en-IN" }` |
| GET | /drafts | This device's drafts |
| GET, PUT, DELETE | /drafts/:schemeId | Read, save or delete a draft |

Draft routes need an `X-Device-Id` header (a random UUID).

## Before real use

- Scheme data is demo data and has not been verified.
- There is no login or rate limiting. Drafts hold names and mobile numbers, so add both first.
- Only document file names are stored. There is no file upload.
- The app's Help page says drafts stay on the device. Change that text before syncing drafts to the server.
