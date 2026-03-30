/**
 * Generates Frontier-Tower-Newsletter-Architecture.docx (use cases, architecture, workflows, tech flows).
 * Run: npm run doc:architecture
 */

import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } from 'docx';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'docs');
const outFile = path.join(outDir, 'Frontier-Tower-Newsletter-Architecture.docx');

function h1(text) {
  return new Paragraph({ heading: HeadingLevel.TITLE, alignment: AlignmentType.CENTER, children: [new TextRun({ text, bold: true })] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, spacing: { before: 240, after: 120 }, children: [new TextRun({ text, bold: true })] });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 }, children: [new TextRun({ text })] });
}
function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text, ...opts })]
  });
}
function bullet(text) {
  return new Paragraph({
    spacing: { after: 80 },
    bullet: { level: 0 },
    children: [new TextRun(text)]
  });
}
function mono(text) {
  return new Paragraph({
    spacing: { after: 80 },
    children: [new TextRun({ text, font: 'Consolas', size: 20 })]
  });
}

const generated = new Date().toISOString().slice(0, 10);

const children = [
  h1('Frontier Tower — AI Newsletter MVP'),
  p(`Architecture & workflows document. Generated ${generated}.`, { italics: true }),
  p('Repository: aiautonewsletter-mvp (Node.js + Express + static HTML UI).', { italics: true }),

  h2('1. Use cases'),
  h3('1.1 Community operator'),
  bullet('Maintain a queue of tower events (pending vs already used in a newsletter).'),
  bullet('Pull a large demo dataset or import a single public Luma event by URL.'),
  bullet('Filter pending events by category, place/floor, or “no place parsed”.'),
  bullet('Generate AI-written digests for the selected month and review or export them.'),

  h3('1.2 Content / comms lead'),
  bullet('Produce a full monthly digest plus separate newsletters per category and per detected venue (e.g. Floor 18, Rooftop).'),
  bullet('Use narrative recap style (not form-style bullet fields) with optional “What’s next?” blocks from announcements.'),
  bullet('Copy raw text or download; Vibe Coding digests show an extra branded banner only in the in-app HTML viewer.'),

  h3('1.3 Automated run (optional)'),
  bullet('With AUTO_GENERATE=true in .env, trigger generation on a cron schedule (1st of month).'),

  h2('2. Architecture'),
  p('Thin three-tier shape: browser UI → JSON REST + SSE API → file-backed persistence and external LLM APIs.'),

  h3('2.1 Client (index.html)'),
  bullet('Single-page UI: Events tab (filters, CRUD, Luma import, Pull Luma), Newsletters tab (filters, view/delete), modals for edit event, generate (SSE), view newsletter.'),
  bullet('Tailwind via CDN; category/location helpers mirror server rules for filters and “Will generate” preview.'),
  bullet('config.js endpoint exposes which AI provider is active (Anthropic vs OpenAI).'),

  h3('2.2 Server (server.js)'),
  bullet('Express on 127.0.0.1; serves index.html, static assets, /config.js.'),
  bullet('Persistence: data/events.json, data/newsletters.json (no database).'),
  bullet('AI: system prompt enforces Frontier voice and recap format; user message built from sorted event records.'),
  bullet('Provider order: Anthropic (streaming HTTPS) first, fallback to OpenAI if configured and primary fails.'),
  bullet('luma-scrape.js: fetches Luma/lu.ma HTML, parses __NEXT_DATA__, maps to event fields; import defaults category to vibecoding.'),

  h3('2.3 External systems'),
  bullet('Anthropic Messages API and/or OpenAI Chat Completions (streaming).'),
  bullet('Luma public event pages (HTTPS fetch for scrape).'),
  bullet('No Apify in the default path; scrape is direct.'),

  h2('3. Workflows'),
  h3('3.1 Seed or add events'),
  bullet('Pull Luma Events: POST /api/pull-luma appends all rows from luma-demo-data.js with new ids.'),
  bullet('Import Luma URL: POST /api/import-luma-url { url } scrapes one event; dedupe by lumaApiId.'),
  bullet('Manual: POST /api/events or UI “Add Event”.'),

  h3('3.2 Prepare generation'),
  bullet('Only events with processed === false are “pending”.'),
  bullet('User picks month/year in Generate modal; UI lists phases: full digest + each category slice + each parsed location.'),

  h3('3.3 Generate and store'),
  bullet('POST /api/generate with JSON body { monthYear }; response is text/event-stream (SSE).'),
  bullet('Server sorts pending events chronologically (parsed from datetime string).'),
  bullet('For each phase: buildUserMessage(events, monthYear, focusLabel) → stream tokens → append FIXED_FOOTER → save one newsletter object → SSE phaseDone.'),
  bullet('After all phases succeed, all pending events in that run are marked processed: true.'),

  h3('3.4 Consume output'),
  bullet('GET /api/newsletters; filter in UI by category, full monthly, or location key.'),
  bullet('View modal renders markdown-like body to HTML; Vibe Coding category adds banner + title suffix only in that view.'),
  bullet('Copy/Download use raw stored content (no banner).'),

  h2('4. Tech flows'),
  h3('4.1 Event lifecycle (data flow)'),
  mono('[ Luma page | Demo JS | Form ] → events.json (pending) → /api/generate → newsletters.json + events.json (processed)'),

  h3('4.2 Generate request (SSE)'),
  bullet('Client: fetch("/api/generate", { method: "POST", body: JSON.stringify({ monthYear }) }) → ReadableStream.'),
  bullet('Server: flush headers → send phases[] manifest → for each group: phaseStart → token chunks { text } → phaseDone → final { done }.'),
  bullet('Client parses lines starting with "data: " as JSON; updates phase chips and live text area.'),

  h3('4.3 Prompt assembly'),
  bullet('System: fixed SYSTEM_PROMPT (tone, ### recap headings, category emojis, What’s next rules, no invented facts).'),
  bullet('User: MONTH + chronological note + optional DIGEST FOCUS + numbered EVENT blocks (name, category, datetime, host, description, blasts, signed up, attended, announcements).'),

  h3('4.4 Grouping logic'),
  bullet('__all: all pending events, sorted.'),
  bullet('byCategory: one group per distinct category key (__other for missing/unknown meta).'),
  bullet('byLocation: extractLocation(datetime) → floor_N | rooftop | lobby | outdoor; one group per key; floors sorted numerically.'),
  bullet('Newsletter record: monthYear, generatedAt, provider, categories[], locationKey, floor, eventIds, eventCount, content.'),

  h3('4.5 Failure modes'),
  bullet('No API keys: generate returns 400; UI shows key missing badge.'),
  bullet('No pending events: generate returns 400.'),
  bullet('Duplicate Luma import: 409.'),
  bullet('Anthropic error mid-stream: fallback to OpenAI if available; else SSE error and partial saves may be inconsistent (operator should retry from clean pending set).'),

  h2('5. Key files'),
  bullet('server.js — API, prompts, sort, generate loop, cron.'),
  bullet('index.html — UI, filters, SSE client, newsletter HTML renderer.'),
  bullet('luma-scrape.js — Luma URL → event object.'),
  bullet('luma-demo-data.js — demo event array for Pull Luma.'),
  bullet('data/events.json, data/newsletters.json — runtime state.'),
  bullet('.cursor/skills/frontier-newsletter-from-data/SKILL.md — agent skill for same generation rules.'),

  p('— End of document —', { italics: true, color: '666666' })
];

const doc = new Document({
  creator: 'Frontier Tower Newsletter MVP',
  title: 'Architecture & Workflows',
  description: 'Use cases, architecture, workflows, and technical flows',
  sections: [{ children }]
});

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outFile, buffer);
console.log('Wrote', outFile);
