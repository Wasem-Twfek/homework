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
| `id` | string | Server-generated UUID v4 |
| `title` | string | Required, trimmed, 1–100 characters |
| `subject` | string | Required, trimmed, 1–80 characters |
| `content` | string | Required, trimmed, 1–2000 characters |
| `createdAt` | string | API-generated ISO 8601 timestamp |

- Browser `GET /api/items` is proxied to NestJS `GET /api/items`; response: `Item[]`, initially `[]`.
- Browser `POST /api/items` is proxied to NestJS `POST /api/items`; request: `{ "title": "...", "subject": "...", "content": "..." }`; response: the created item (HTTP 201).
- Missing, empty, whitespace-only, incorrectly typed, or overlong values return HTTP 400 and do not change the array. Validation errors identify the rejected field.

Example POST request:
```json
{"title":"Learning React","subject":"Computer Science","content":"React uses components and state."}
```
Example POST response (HTTP 201; GET returns an array of these records):
```json
{"id":"620971c0-eb3a-41ef-9e03-6ab88e213ba2","title":"Learning React","subject":"Computer Science","content":"React uses components and state.","createdAt":"2026-12-26T21:40:00.000Z"}
```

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
Client URL: `http://localhost:5173`. Vite requires port 5173 (`strictPort: true`); stop any existing process using it before starting a second instance.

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

- **Тема и коллекция:** StudyStack — учебные заметки. API: `GET /api/items` и `POST /api/items`; поля и JSON описаны выше.
- **Источник каркаса:** создано с нуля с использованием React, Vite и NestJS; готовое стороннее приложение не использовалось.
- **Прокси:** Vite передаёт путь `/api/items` без изменения, так как NestJS задаёт глобальный префикс `api`.

Первоначальный фактический запрос к ChatGPT был общим для обеих частей и включал полное условие задания: «now i have homework 6 i want you to automate everything do the task and push on github on this repo». Дополнительный запрос на проверку: «i will give you the task again and make sure that everything it right». Скриншоты фактических диалогов React и NestJS приложены.

| Часть | Ассистент и фактический запрос | Изменённый файл и что принято | Результат проверки |
|---|---|---|---|
| React | ChatGPT — «Review and improve the React components of my StudyStack application. Improve accessibility and error handling while preserving GET and POST functionality.» | `src/App.tsx`, `src/components/NoteForm.tsx`, `src/components/NoteList.tsx`, `src/styles.css` — проверка ответа API, понятные сетевые ошибки, фокус на невалидном поле, сохранение черновика, защита от повторной отправки, озвучивание статусов и количества найденных заметок, видимый фокус клавиатуры. | Проверка 8; базовые сценарии 1–3, 5, 6 |
| NestJS | ChatGPT — «Review and improve the NestJS backend of my StudyStack application. Improve record validation and unique ID generation while preserving the in-memory collection and GET/POST endpoints.» | `server/src/items/items.service.ts`, `server/scripts/smoke-test.mjs` — валидация объекта и каждого поля до сохранения, информативный HTTP 400, UUID v4, тесты некорректных запросов и уникальности идентификаторов. | Проверка 9; базовые сценарии 1–4 |

### Проверки приложения

1. **GET:** в Codespaces после запуска получено пустое состояние «Your library is empty». При повторной загрузке через Try again наблюдалось «Gathering your notes…»; после создания записи отображался заполненный список. GitHub Actions подтвердил HTTP 200 и пустой массив нового процесса.
2. **POST через форму:** при проверке в Codespaces создана заметка «Homework 6 verification»; без перезагрузки она появилась в списке, счётчик стал 1, показан статус «Note saved successfully». GitHub Actions подтвердил HTTP 201 и наличие созданной записи.
3. **Обновление страницы:** при работающем NestJS заметка «Homework 6 verification» сохранилась после обновления. Ранее аналогичный сценарий проверен на заметке «Learning React» с ответом GET в Network (см. [app.png](docs/screenshots/app.png)). После восстановления сервера запись «Recovered after restart» также осталась после обновления.
4. **Пустые значения:** в браузере отправка заголовка `''` и `'   '` при заполненном тексте привела к «Please complete the title, subject, and note fields.» и `aria-invalid=true`; список остался пустым. Прямые POST через прокси Vite (`http://localhost:5173/api/items`) из терминала Codespaces вернули HTTP 400 для обоих вариантов, сообщение «title must be a non-empty string.» и `unchanged: true` после повторного GET. Эти запросы также подтверждены GitHub Actions; выполнены из терминала, а не Chrome Console.
5. **Недоступность сервера и восстановление:** остановлен процесс NestJS при открытой странице. POST показал «Unable to save note (HTTP 500). Please try again.»; черновик сохранился, список остался из двух записей. После обновления GET показал «The server returned HTTP 500» и кнопку Try again. После запуска NestJS без изменений кода Try again показал загрузку и пустой список; новый POST создал «Recovered after restart», последующий GET после обновления вернул ту же запись. Ошибка и восстановление подтверждены браузерной проверкой.
6. **Дополнительная функция с AI:** ChatGPT реализовал поиск по заголовку, предмету и содержанию, фильтр по предмету и счётчик (`src/components/NoteList.tsx`, `src/App.tsx`) в рамках исходного запроса на выполнение задания 6. В браузере поиск `nonexistent-123` показал «No matching notes», поиск `Homework` вернул созданную запись; счётчик обновился после POST.
7. **Ручной вклад:** студент самостоятельно внёс две строки `port: 5173` и `strictPort: true` в `vite.config.ts` после рекомендации ассистента, чтобы при занятом порте Vite не запускался на другом адресе, отличном от README. Проверка: `npm run build` успешно; при попытке второго запуска Vite вывел «Port 5173 is already in use» и завершился с кодом 1; GET через действующий прокси вернул HTTP 200. Изменение проверено и сохранено в Git (коммит `9a072c0`).
8. **Улучшения React с AI:** адреса GET/POST сохранены; проверка структуры ответа, обработка сетевых ошибок, доступные поля и статусы, защита от повторной отправки. Проверка сборки и API после изменений: [GitHub Actions](https://github.com/Wasem-Twfek/homework/actions/runs/52017122326). В браузере подтверждены видимый текст ошибки, `aria-invalid=true`, сохранение черновика при недоступности API и статус успешного сохранения. Полный аудит скринридером не выполнялся.

9. **Улучшения NestJS с AI:** адреса GET/POST и хранение в памяти сохранены. `randomUUID()` генерирует идентификаторы; валидатор проверяет тип, пустоту и длину до изменения массива. Расширенный HTTP-тест пройден: проверены два разных UUID, отклонение пустых, отсутствующих, неверно типизированных и слишком длинных полей, HTTP 400 и неизменность массива. [GitHub Actions](https://github.com/Wasem-Twfek/homework/actions/runs/52019159593).

Автоматическая проверка сборок React и NestJS, GET, POST, обоих невалидных значений и очистки при перезапуске прошла после исправлений: [GitHub Actions](https://github.com/Wasem-Twfek/homework/actions/runs/52016777747).

### Скриншоты

- [React: ChatGPT, фактический запрос и фрагмент ответа](docs/screenshots/react.png).
- [NestJS: ChatGPT, фактический запрос и фрагмент ответа](docs/screenshots/nest.png).
- [Приложение после обновления: форма, список и ответ GET в Network](docs/screenshots/app.png).

> **In-memory storage warning:** Notes exist only in the NestJS process. Refreshing the browser while NestJS is running preserves them; restarting NestJS clears the collection.
