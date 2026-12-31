# MICSEVA (MERN)

- `client/` React app (Vite)
- `backend/` Express + MongoDB API, see `backend/README.md`

Run the backend first, then:

```
cd client
npm install
cp .env.example .env
npm run dev
```
The client loads schemes from the API and falls back to its bundled copy if the server is off.
Drafts are still saved only in the browser. Voice input works best in Chrome. Data and replies are demo only.
