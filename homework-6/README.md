# Homework 6 — StudyStack (React + NestJS)

**Topic:** A single-collection learning-notes app. Users can create, browse, search, and filter study notes. The collection lives in an in-memory array inside the NestJS service.

## Stack and requirements

- React + TypeScript + Vite (client)
- NestJS + TypeScript (API)
- Node.js 20+ and npm
- No database, authentication, deployment, or external runtime APIs.

## Entity and API contract

Collection: `items` (learning notes).

| Field | Type | Constraints |
|---|---|---|
| `id` | string | Generated identifier |
| `title` | string | Required, trimmed, 1–100 characters |
| `subject` | string | Required, trimmed, 1–80 characters |
| `content` | string | Required, trimmed, 1–2000 characters |
| `createdAt` | string | API-generated ISO 8601 timestamp |

- Browser `GET /api/items` is proxied to NestJS `GET /api/items`; response: `Item[]`, initially `[]`.
- Browser `POST /api/items` is proxied to NestJS `POST /api/items`; request: `{ "title": "...", "subject": "...", "content": "..." }`; response: the created item (HTTP 201).
- Missing, empty, whitespace-only, or overlong values return HTTP 400 and do not change the array.

## Install and run

Use two terminals from this directory.

**Terminal 1 — NestJS API**
```bash
cd server
npm install
npm run start:dev
```
API URL: `http://localhost:3000/api/items`.

**Terminal 2 — React client**
```bash
npm install
npm run dev
```
Client URL: `http://localhost:5173`.

Build the client with `npm run build` in this directory. Build the API with `npm run build` from `server/`.

## Project structure

```text
homework-6/
├── docs/screenshots/       # Required evidence images
├── server/src/items/       # Module, controller, service, DTO and Item type
├── server/src/app.module.ts
├── server/src/main.ts
├── src/components/         # NoteForm and NoteList
├── src/App.tsx             # Page and API/state coordination
├── src/types.ts
├── src/styles.css
├── index.html
└── vite.config.ts          # /api proxy to localhost:3000
```

## Работа с AI-ассистентом

- **Тема и коллекция; пути GET/POST и JSON:** StudyStack — коллекция заметок `items`. `GET /api/items` возвращает массив. `POST /api/items` принимает `{title, subject, content}` и возвращает созданную запись.
- **Источник каркаса:** создано с нуля на Vite + React и NestJS; готовый сторонний каркас приложения не использован.

| Часть | Ассистент и фактический запрос | Изменённый файл и что принято | Результат проверки |
|---|---|---|---|
| React | OpenAI ChatGPT: “Build a polished React + TypeScript single-collection learning-notes UI. Implement a page, validated creation form, searchable/filterable list, loading/empty/error states, and use GET/POST through `/api/items`.” | `src/App.tsx`, `src/components/NoteForm.tsx`, `src/components/NoteList.tsx`, `src/types.ts`, `src/styles.css`, `vite.config.ts` — state, form, list, filters and proxy. | See Application Checks; local build and browser verification remain to be run. |
| NestJS | OpenAI ChatGPT: “Implement a NestJS items module, controller and service with an in-memory array. Add GET and POST; reject missing, empty and whitespace-only title, subject or content with HTTP 400.” | `server/src/items/*`, `server/src/app.module.ts`, `server/src/main.ts` — service, controller, routes and server-side validation. | See Application Checks; local build and HTTP verification remain to be run. |

## AI-assisted additional feature

- **Assistant:** OpenAI ChatGPT.
- **Request:** “Add client-side search and subject filtering to the study-notes collection, keeping the server API simple and in-memory.”
- **Files:** `src/components/NoteList.tsx` and `src/App.tsx`.
- **Accepted change:** live search over title, subject, and content, plus a subject selector.
- **Validation:** filtering operates on the fetched typed array; verify matching and no-match queries in the browser after the client build.

## Manual contribution

- **Reason:** Prevent malformed direct API requests from polluting the in-memory collection, including requests that bypass React.
- **File:** `server/src/items/items.service.ts`.
- **Change:** trim and validate every field and enforce length bounds before appending.
- **Review:** verify valid POST creates one item; invalid/whitespace-only POST returns HTTP 400 and GET remains unchanged.

## Проверки приложения

These are the required local verification steps. Do not mark a check as passed until it has actually been run.

- **GET:** observe loading; test an empty response; then test a populated list. Actual result: pending local runtime verification.
- **POST через форму:** create a note; verify server response and immediate list update without reload. Actual result: pending local runtime verification.
- **Обновление страницы:** refresh while NestJS remains running; confirm GET returns the same note. Actual result: pending local runtime verification.
- **Empty values:** test blank and whitespace-only fields through the form, then direct `POST /api/items`; expect form validation and HTTP 400 respectively. GET should remain unchanged.
- **Server unavailable and recovery:** stop NestJS; verify form submission and page refresh show network errors and no note is appended. Restart NestJS and retry. The restarted process has an empty in-memory array.
- **AI feature:** search and subject filter in `src/components/NoteList.tsx`; verify matching and no-match states.
- **Manual contribution:** server-side validation in `server/src/items/items.service.ts`; verify whitespace-only direct POST returns HTTP 400 and GET is unchanged.

## Screenshots

Save three genuine screenshots after running the app and performing the checks:

- [React assistant request and response](docs/screenshots/react.png)
- [NestJS assistant request and response](docs/screenshots/nest.png)
- [Application after creating a note and refreshing, with GET in Network](docs/screenshots/app.png)

> **In-memory storage warning:** Notes exist only in the NestJS process. Refreshing the browser while NestJS is running preserves them; restarting NestJS clears the collection.
