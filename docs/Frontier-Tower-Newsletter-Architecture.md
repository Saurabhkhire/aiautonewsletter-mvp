# Frontier Tower — AI Newsletter MVP

*Architecture, use cases, workflows, and technical flows.*

**Repository:** `aiautonewsletter-mvp` (Node.js + Express + static HTML UI)

**Companion:** Word export — `Frontier-Tower-Newsletter-Architecture.docx` (regenerate with `npm run doc:architecture`)

**Sample Vibe Coding digest (PDF):** `Vibe-Coding-Newsletter-Sample.pdf` — illustrative March 2026 narrative; regenerate with `npm run doc:vibe-pdf`

**Agent skill (generation rules):** `.cursor/skills/frontier-newsletter-from-data/SKILL.md`

---

## 1. Use cases

### 1.1 Community operator

- Maintain a queue of tower events (pending vs already used in a newsletter).
- Pull a large demo dataset or import a single public Luma event by URL.
- Filter pending events by category, place/floor, or “no place parsed”.
- Generate AI-written digests for the selected month and review or export them.

### 1.2 Content / comms lead

- Produce a full monthly digest plus separate newsletters per category and per detected venue (e.g. Floor 18, Rooftop).
- Use narrative recap style (not form-style bullet fields) with optional “What’s next?” blocks from announcements.
- Copy raw text or download; Vibe Coding digests show an extra branded banner only in the in-app HTML viewer.

### 1.3 Automated run (optional)

- With `AUTO_GENERATE=true` in `.env`, trigger generation on a cron schedule (1st of the month).

---

## 2. Architecture

Thin three-tier shape: **browser UI → JSON REST + SSE API → file-backed persistence and external LLM APIs.**

### 2.1 Client (`index.html`)

- Single-page UI: **Events** tab (filters, CRUD, Luma import, Pull Luma), **Newsletters** tab (filters, view/delete), modals for edit event, generate (SSE), view newsletter.
- Tailwind via CDN; category/location helpers mirror server rules for filters and “Will generate” preview.
- `/config.js` exposes which AI provider is active (Anthropic vs OpenAI).

### 2.2 Server (`server.js`)

- Express on `127.0.0.1`; serves `index.html`, static assets, `/config.js`.
- **Persistence:** `data/events.json`, `data/newsletters.json` (no database).
- **AI:** system prompt enforces Frontier voice and recap format; user message built from sorted event records.
- **Provider order:** Anthropic (streaming HTTPS) first, fallback to OpenAI if configured and primary fails.
- **`luma-scrape.js`:** fetches Luma/lu.ma HTML, parses `__NEXT_DATA__`, maps to event fields; import defaults category to `vibecoding`.

### 2.3 External systems

- Anthropic Messages API and/or OpenAI Chat Completions (streaming).
- Luma public event pages (HTTPS fetch for scrape).
- No Apify in the default path; scrape is direct.

---

## 3. Workflows

### 3.1 Seed or add events

- **Pull Luma Events:** `POST /api/pull-luma` appends all rows from `luma-demo-data.js` with new ids.
- **Import Luma URL:** `POST /api/import-luma-url` with `{ url }` scrapes one event; dedupe by `lumaApiId`.
- **Manual:** `POST /api/events` or UI “Add Event”.

### 3.2 Prepare generation

- Only events with `processed === false` are “pending”.
- User picks month/year in Generate modal; UI lists phases: full digest + each category slice + each parsed location.

### 3.3 Generate and store

- `POST /api/generate` with JSON body `{ monthYear }`; response is `text/event-stream` (SSE).
- Server sorts pending events chronologically (parsed from `datetime` string).
- For each phase: `buildUserMessage(events, monthYear, focusLabel)` → stream tokens → append `FIXED_FOOTER` → save one newsletter object → SSE `phaseDone`.
- After all phases succeed, all pending events in that run are marked `processed: true`.

### 3.4 Consume output

- `GET /api/newsletters`; filter in UI by category, full monthly, or location key.
- View modal renders markdown-like body to HTML; Vibe Coding category adds banner + title suffix only in that view.
- Copy/Download use raw stored content (no banner).

---

## 4. Tech flows

### 4.1 Event lifecycle (data flow)

```text
[ Luma page | Demo JS | Form ] → events.json (pending) → /api/generate → newsletters.json + events.json (processed)
```

### 4.2 Generate request (SSE)

- **Client:** `fetch("/api/generate", { method: "POST", body: JSON.stringify({ monthYear }) })` → `ReadableStream`.
- **Server:** flush headers → send `phases[]` manifest → for each group: `phaseStart` → token chunks `{ text }` → `phaseDone` → final `{ done }`.
- **Client:** parses lines starting with `data: ` as JSON; updates phase chips and live text area.

### 4.3 Prompt assembly

- **System:** fixed `SYSTEM_PROMPT` (tone, `###` recap headings, category emojis, What’s next rules, no invented facts).
- **User:** `MONTH` + chronological note + optional `DIGEST FOCUS` + numbered `EVENT` blocks (name, category, datetime, host, description, blasts, signed up, attended, announcements).

### 4.4 Grouping logic

- **`__all`:** all pending events, sorted.
- **byCategory:** one group per distinct category key (`__other` for missing/unknown meta).
- **byLocation:** `extractLocation(datetime)` → `floor_N` | `rooftop` | `lobby` | `outdoor`; one group per key; floors sorted numerically.
- **Newsletter record:** `monthYear`, `generatedAt`, `provider`, `categories[]`, `locationKey`, `floor`, `eventIds`, `eventCount`, `content`.

### 4.5 Failure modes

- No API keys: generate returns 400; UI shows key missing badge.
- No pending events: generate returns 400.
- Duplicate Luma import: 409.
- Anthropic error mid-stream: fallback to OpenAI if available; else SSE error and partial saves may be inconsistent (operator should retry from a clean pending set).

---

## 5. Key files

| File | Role |
|------|------|
| `server.js` | API, prompts, sort, generate loop, cron |
| `index.html` | UI, filters, SSE client, newsletter HTML renderer |
| `luma-scrape.js` | Luma URL → event object |
| `luma-demo-data.js` | Demo event array for Pull Luma |
| `data/events.json` | Runtime events |
| `data/newsletters.json` | Saved newsletters |
| `.cursor/skills/frontier-newsletter-from-data/SKILL.md` | Agent skill for generation rules |

---

*End of document.*
