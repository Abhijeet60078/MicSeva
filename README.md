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
# MICSEVA

**Voice-First Multilingual AI Agent for Effortless Citizen Workflows**

Built for Hack Uttar Pradesh 2026

## The Problem

English-heavy government portals and long forms shut out regional-dialect speakers.

## Our Solution

Speak naturally. MICSEVA is designed to find verified scheme rules, draft the application and reply aloud.

## Key Features

- **Vernacular Voice:** Speak in your regional dialect.
- **RAG Verification:** Answers cite official documents.
- **Auto-Fill Agent:** Speech becomes an editable draft.
- **Accessible Design:** Large buttons, audio guidance and a text mode.
- **Built for real conditions:** Designed for low literacy and weak networks.

## How It Works

```mermaid
flowchart LR
    A[Speak] --> B[Transcribe] --> C[Verify with RAG] --> D[Auto-Fill] --> E[Respond with source]
```

1. **Speak:** The citizen asks a question.
2. **Transcribe:** Speech becomes text.
3. **Verify (RAG):** Official rules are retrieved.
4. **Auto-Fill:** A draft application is prepared.
5. **Respond:** A spoken answer is given with its source.

The citizen always reviews the draft before submitting.

## Architecture

| Layer | Responsibility |
|---|---|
| React Client | Voice interface and draft review |
| Node.js & Express | Sessions and audio routing |
| FastAPI AI Engine | Speech, retrieval and reasoning |
| MongoDB Atlas (with vector search) | Profiles, drafts and scheme search |

## Tech Stack

- **Speech and translation (ASR / NMT / TTS):** BHASHINI / AI4Bharat
- **AI:** Multilingual LLM + RAG over source-cited PDFs
- **AI service:** FastAPI
- **Web:** React, Node.js, Express, MongoDB Atlas
- **DevOps:** Docker, GitHub Actions CI/CD, Nginx

## User Flow

Choose Language → Tap to Speak → Review Summary

## Expected Impact

- Less typing
- Less English dependency
- Faster assisted service

| Method | Relative form-completion effort |
|---|---|
| Traditional Portal | 100 |
| Assisted CSC | 60 |
| MICSEVA Voice Flow | 35 |

> These figures are illustrative targets, not measured results. Pilot testing will validate them.

## Roadmap

- [ ] **Phase 1, Text Skeleton:** Chat and draft form
- [ ] **Phase 2, RAG Indexing:** Cited scheme answers
- [ ] **Phase 3, Voice Pipeline:** Hindi first, more dialects after testing
- [ ] **Phase 4, Docker & Field Test:** Deploy, measure and improve

## Team

- Abhijeet Mishra, GLA University
- Kaushal Kumar Prajapati, GLA University

---

*Building inclusive digital governance across Uttar Pradesh and Bharat.*
