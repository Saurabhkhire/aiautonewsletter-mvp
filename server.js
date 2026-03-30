require('dotenv').config();

const express = require('express');
const fs = require('fs');
const path = require('path');
const https = require('https');
const cron = require('node-cron');
const OpenAI = require('openai');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'events.json');
const NEWSLETTERS_FILE = path.join(DATA_DIR, 'newsletters.json');

// ── Bootstrap data directory ──────────────────────────────────────────────────
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
if (!fs.existsSync(EVENTS_FILE)) fs.writeFileSync(EVENTS_FILE, '[]');
if (!fs.existsSync(NEWSLETTERS_FILE)) fs.writeFileSync(NEWSLETTERS_FILE, '[]');

// ── Provider detection ────────────────────────────────────────────────────────
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY || '';
const OPENAI_KEY = process.env.OPENAI_API_KEY || '';

const hasAnthropic = !!(ANTHROPIC_KEY && !ANTHROPIC_KEY.startsWith('sk-ant-your-key'));
const hasOpenAI    = !!(OPENAI_KEY && !OPENAI_KEY.startsWith('sk-proj-your-key'));

// Lazy-init OpenAI client only if key is available
const openai = hasOpenAI ? new OpenAI({ apiKey: OPENAI_KEY }) : null;

// ── Category labels & emojis (mirrored from frontend) ────────────────────────
const CAT_META = {
  party:      { label: 'Party / Happy Hour', emoji: '🎉' },
  mixer:      { label: 'Mixer',              emoji: '🍸' },
  hackathon:  { label: 'Hackathon',          emoji: '💻' },
  workshop:   { label: 'Workshop',           emoji: '🛠'  },
  demo:       { label: 'Demo Day',           emoji: '🎤' },
  fireside:   { label: 'Fireside',           emoji: '🔥' },
  wellness:   { label: 'Wellness',           emoji: '🧘' },
  dinner:     { label: 'Dinner',             emoji: '🍽'  },
  skillshare: { label: 'Skillshare',         emoji: '📚' },
  art:        { label: 'Art',                emoji: '🎨' },
  film:       { label: 'Film',               emoji: '🎬' },
  latenight:  { label: 'Late Night',         emoji: '🌙' },
  conference: { label: 'Conference',         emoji: '🎙'  },
  meeting:    { label: 'Meeting',            emoji: '📋' },
  vibecoding: { label: 'Vibe Coding',        emoji: '⚡' },
};

// ── Constants ─────────────────────────────────────────────────────────────────
const FIXED_FOOTER = `Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?
• Be part of creating the first self-governed vertical village
• Connect with the most creative people in the city
• Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/
Need more reading? Visit https://frontiertower.notion.site/`;

const SYSTEM_PROMPT = `You are the voice of Frontier Tower — a bold, self-governed vertical community in the heart of the city. Your job is to write the monthly newsletter.

Tone: warm, exciting, community-driven. Not corporate. Not salesy. Write like a trusted community insider — vivid, readable, magazine-style prose.

OUTPUT RULES (strict):
- Do not use labeled field blocks like "Date/Time/Place:", "Hosted By:", "What it was about:", "Highlights:", "Attendance Note:", or bullet lists that mirror a form. Never dump metadata as a list of labels.
- For EVERY event, write a narrative recap section using this shape:

### [emoji] [Event Name] Recap — [short date]

Use a short natural date (e.g. "March 7" or "Friday, March 7") taken from the event data. Pick one emoji for the event from the category when provided:
party 🎉 · mixer 🍸 · hackathon 💻 · workshop 🛠 · demo 🎤 · fireside 🔥 · wellness 🧘 · dinner 🍽 · skillshare 📚 · art 🎨 · film 🎬 · latenight 🌙 · conference 🎙 · meeting 📋 · vibecoding ⚡ · otherwise 📌

Then write 2–5 short paragraphs of flowing prose (no bullets in the main story unless a single short list truly fits). Weave in naturally:
- when and where it happened, host vibe if relevant
- what the event was for (from description)
- what actually happened — especially highlights from blasts, specific moments, names only if given in the data
- attendance in human language (signed up vs showed up, or informal turnout — never clinical)

If there are announcements for this event, end that event section with:

🚀 **What's next?**

Followed by 1–3 short lines (can be separate paragraphs) expanding the announcements in an inviting way. If there are no announcements, omit the entire "What's next?" block.

Whole-newsletter structure:
1. A catchy subject line / headline for the month (use # at the start for the main title if you use markdown-style headings).
2. A short opening (2–3 sentences) for the digest.
3. One recap section per event, in the format above.
4. A brief closing paragraph for the month — forward-looking, energizing.

Do not include the footer. Do not add facts, names, numbers, or quotes not present in the data. Keep it grounded in what you were given.`;

// ── Location extraction ───────────────────────────────────────────────────────
function extractLocation(datetime) {
  if (!datetime) return null;
  const floorMatch = datetime.match(/(?:floor\s+(\d+)|(\d+)(?:st|nd|rd|th)?\s+floor)/i);
  if (floorMatch) {
    const num = parseInt(floorMatch[1] || floorMatch[2]);
    return { key: `floor_${num}`, label: `Floor ${num}`, floor: num, emoji: '🏢' };
  }
  if (/rooftop/i.test(datetime)) return { key: 'rooftop', label: 'Rooftop',      floor: null, emoji: '🌆' };
  if (/lobby/i.test(datetime))   return { key: 'lobby',   label: 'Lobby',        floor: null, emoji: '🚪' };
  if (/outdoor|garden|plaza/i.test(datetime)) return { key: 'outdoor', label: 'Outdoor', floor: null, emoji: '🌳' };
  return null;
}

// Default calendar year for strings like "March 1, 6PM" (demo copy is March 2026)
const SORT_DEFAULT_YEAR = 2026;
const MONTH_SORT_MAP = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
};

/** Parse first date + first clock time in a free-form event datetime string for sorting */
function eventStartTimestamp(datetimeStr) {
  if (!datetimeStr) return Number.MAX_SAFE_INTEGER;
  const s = String(datetimeStr);
  const monthMatch = s.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2})(?:,?\s*(\d{4}))?/i);
  if (!monthMatch) return Number.MAX_SAFE_INTEGER;
  const mon = MONTH_SORT_MAP[monthMatch[1].toLowerCase()];
  if (mon === undefined) return Number.MAX_SAFE_INTEGER;
  const day = parseInt(monthMatch[2], 10);
  const year = monthMatch[3] ? parseInt(monthMatch[3], 10) : SORT_DEFAULT_YEAR;
  const timeMatch = s.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  let h = 0;
  let min = 0;
  if (timeMatch) {
    let hh = parseInt(timeMatch[1], 10);
    const ap = timeMatch[3].toUpperCase();
    if (ap === 'PM' && hh !== 12) hh += 12;
    if (ap === 'AM' && hh === 12) hh = 0;
    h = hh;
    min = parseInt(timeMatch[2], 10);
  }
  return new Date(year, mon, day, h, min, 0, 0).getTime();
}

function sortEventsChronologically(list) {
  return [...list].sort((a, b) => eventStartTimestamp(a.datetime) - eventStartTimestamp(b.datetime));
}

// ── Data helpers ──────────────────────────────────────────────────────────────
function readData(name) {
  const file = name === 'events' ? EVENTS_FILE : NEWSLETTERS_FILE;
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { return []; }
}

function writeData(name, data) {
  const file = name === 'events' ? EVENTS_FILE : NEWSLETTERS_FILE;
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

function buildUserMessage(events, monthYear, focusLabel) {
  const ordered = sortEventsChronologically(events);
  let msg = `MONTH: ${monthYear}\n`;
  msg += 'Events are listed in chronological order (earliest first).\n';
  if (focusLabel) msg += `DIGEST FOCUS: ${focusLabel} events only\n`;
  msg += '\n';
  ordered.forEach((ev, i) => {
    msg += `EVENT ${i + 1}:\n`;
    if (ev.name)          msg += `- Name: ${ev.name}\n`;
    if (ev.category)      msg += `- Category: ${ev.category}\n`;
    if (ev.datetime)      msg += `- Date/Time/Place: ${ev.datetime}\n`;
    if (ev.host)          msg += `- Hosted By: ${ev.host}\n`;
    if (ev.description)   msg += `- Description: ${ev.description}\n`;
    if (ev.blasts?.length) {
      msg += `- Blasts:\n`;
      ev.blasts.forEach(b => { msg += `    • ${b}\n`; });
    }
    if (ev.signedUp)       msg += `- Signed Up: ${ev.signedUp}\n`;
    if (ev.attended)       msg += `- Actually Attended: ${ev.attended}\n`;
    if (ev.announcements)  msg += `- Announcements: ${ev.announcements}\n`;
    msg += '\n';
  });
  return msg;
}

// ── AI providers ──────────────────────────────────────────────────────────────

// Stream from Anthropic; calls sendSSE({ text }) for each chunk
async function streamAnthropic(userMessage, sendSSE) {
  const body = JSON.stringify({
    model: 'claude-opus-4-6',
    max_tokens: 4096,
    stream: true,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userMessage }]
  });

  return new Promise((resolve, reject) => {
    const options = {
      hostname: 'api.anthropic.com',
      path: '/v1/messages',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_KEY,
        'anthropic-version': '2023-06-01',
        'Content-Length': Buffer.byteLength(body)
      }
    };

    const req = https.request(options, res => {
      if (res.statusCode !== 200) {
        let errBody = '';
        res.on('data', c => errBody += c);
        res.on('end', () => {
          try { reject(new Error(JSON.parse(errBody)?.error?.message || `Anthropic ${res.statusCode}`)); }
          catch { reject(new Error(`Anthropic error ${res.statusCode}`)); }
        });
        return;
      }

      let generated = '';
      let buf = '';
      res.on('data', chunk => {
        buf += chunk.toString();
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const raw = line.slice(6).trim();
          if (raw === '[DONE]') continue;
          try {
            const evt = JSON.parse(raw);
            if (evt.type === 'content_block_delta' && evt.delta?.type === 'text_delta') {
              generated += evt.delta.text;
              sendSSE({ text: evt.delta.text });
            }
          } catch (_) {}
        }
      });
      res.on('end', () => resolve(generated));
      res.on('error', reject);
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// Stream from OpenAI; calls sendSSE({ text }) for each chunk
async function streamOpenAI(userMessage, sendSSE) {
  const stream = await openai.chat.completions.create({
    model: 'gpt-4o',
    max_tokens: 4096,
    stream: true,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage }
    ]
  });

  let generated = '';
  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content || '';
    if (text) {
      generated += text;
      sendSSE({ text });
    }
  }
  return generated;
}

// Try Anthropic → fall back to OpenAI; returns { content, provider }
async function generateWithFallback(userMessage, sendSSE) {
  if (hasAnthropic) {
    try {
      console.log('[generate] Using Anthropic (claude-opus-4-6)');
      const content = await streamAnthropic(userMessage, sendSSE);
      return { content, provider: 'anthropic' };
    } catch (err) {
      console.warn(`[generate] Anthropic failed: ${err.message}`);
      if (!hasOpenAI) throw err; // no fallback available
      sendSSE({ info: 'Anthropic unavailable — switching to OpenAI...' });
    }
  }

  if (hasOpenAI) {
    console.log('[generate] Using OpenAI (gpt-4o)');
    const content = await streamOpenAI(userMessage, sendSSE);
    return { content, provider: 'openai' };
  }

  throw new Error('No AI provider available. Set ANTHROPIC_API_KEY or OPENAI_API_KEY in .env');
}

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.static(__dirname, { index: false }));

// ── Config endpoint (tells frontend which provider is active) ─────────────────
app.get('/config.js', (req, res) => {
  const provider = hasAnthropic ? 'anthropic' : hasOpenAI ? 'openai' : 'none';
  res.type('application/javascript');
  res.send(`window.FT_CONFIG = { hasKey: ${provider !== 'none'}, serverMode: true, provider: ${JSON.stringify(provider)} };`);
});

// ── Events API ─────────────────────────────────────────────────────────────────
app.get('/api/events', (req, res) => res.json(readData('events')));

app.post('/api/events', (req, res) => {
  const events = readData('events');
  const event = { ...req.body, id: Date.now(), processed: false, addedAt: new Date().toISOString() };
  events.push(event);
  writeData('events', events);
  res.json(event);
});

app.put('/api/events/:id', (req, res) => {
  const events = readData('events');
  const idx = events.findIndex(e => e.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Event not found' });
  events[idx] = { ...events[idx], ...req.body };
  writeData('events', events);
  res.json(events[idx]);
});

app.delete('/api/events/:id', (req, res) => {
  writeData('events', readData('events').filter(e => e.id !== Number(req.params.id)));
  res.json({ ok: true });
});

app.delete('/api/events', (req, res) => {
  const { scope } = req.query; // 'all' | 'processed'
  const events = readData('events');
  writeData('events', scope === 'processed' ? events.filter(e => !e.processed) : []);
  res.json({ ok: true });
});

// ── Import single event from public Luma URL (scrapes __NEXT_DATA__) ───────────
const { normalizeLumaInput, scrapeLumaEventPage } = require('./luma-scrape');

app.post('/api/import-luma-url', async (req, res) => {
  const pageUrl = normalizeLumaInput(req.body?.url || '');
  if (!pageUrl) {
    return res.status(400).json({ error: 'Paste a valid luma.com or lu.ma event link.' });
  }
  try {
    const scraped = await scrapeLumaEventPage(pageUrl, { category: 'vibecoding' });
    const events = readData('events');
    const dup = scraped.lumaApiId && events.some((e) => e.lumaApiId === scraped.lumaApiId);
    if (dup) {
      return res.status(409).json({ error: 'This Luma event is already in your events list.', duplicate: true });
    }
    const event = {
      ...scraped,
      id: Date.now(),
      processed: false,
      addedAt: new Date().toISOString()
    };
    events.push(event);
    writeData('events', events);
    console.log(`[import-luma-url] ${event.name} (${event.lumaApiId || 'no id'})`);
    res.json({ ok: true, event });
  } catch (err) {
    console.error('[import-luma-url]', err.message);
    const code = err.status === 404 ? 404 : err.code === 'PARSE' ? 422 : 500;
    res.status(code).json({ error: err.message || 'Could not import this Luma page.' });
  }
});

// ── Pull Luma demo events ──────────────────────────────────────────────────────
app.post('/api/pull-luma', (req, res) => {
  try {
    const lumaEvents = require('./luma-demo-data.js');
    const existing = readData('events');
    const base = Date.now();
    const newEvents = lumaEvents.map((ev, i) => ({
      ...ev,
      id: base + i,
      processed: false,
      addedAt: new Date().toISOString()
    }));
    writeData('events', [...existing, ...newEvents]);
    console.log(`[pull-luma] Added ${newEvents.length} events`);
    res.json({ added: newEvents.length, total: existing.length + newEvents.length });
  } catch (err) {
    console.error('[pull-luma]', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Newsletters API ────────────────────────────────────────────────────────────
app.get('/api/newsletters', (req, res) => res.json(readData('newsletters')));

app.delete('/api/newsletters/:id', (req, res) => {
  writeData('newsletters', readData('newsletters').filter(n => n.id !== Number(req.params.id)));
  res.json({ ok: true });
});

app.delete('/api/newsletters', (req, res) => {
  writeData('newsletters', []);
  res.json({ ok: true });
});

// ── Generate Newsletters — all categories in one run (SSE streaming) ──────────
app.post('/api/generate', async (req, res) => {
  let allPending = sortEventsChronologically(readData('events').filter(e => !e.processed));
  if (!allPending.length) {
    return res.status(400).json({ error: 'No pending events. All events are already included in a newsletter.' });
  }
  if (!hasAnthropic && !hasOpenAI) {
    return res.status(400).json({ error: 'No AI provider configured. Set ANTHROPIC_API_KEY or OPENAI_API_KEY in .env' });
  }

  const now = new Date();
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const monthYear = req.body.monthYear || `${months[now.getMonth()]} ${now.getFullYear()}`;

  // Build generation groups: 1 full digest + 1 per category + 1 per floor/location
  const byCategory = {};
  allPending.forEach(e => {
    const key = e.category || '__other';
    (byCategory[key] = byCategory[key] || []).push(e);
  });

  const categoryGroups = Object.entries(byCategory).map(([key, events]) => {
    const meta = CAT_META[key];
    return {
      key,
      label: meta ? meta.label : (key === '__other' ? 'Other Events' : key),
      emoji: meta ? meta.emoji : '📌',
      categories: (key === '__other' || !meta) ? [] : [key],
      locationKey: null, floor: null,
      events
    };
  });

  const byLocation = {};
  allPending.forEach(e => {
    const loc = extractLocation(e.datetime);
    if (loc) {
      if (!byLocation[loc.key]) byLocation[loc.key] = { loc, events: [] };
      byLocation[loc.key].events.push(e);
    }
  });

  const locationGroups = Object.values(byLocation)
    .sort((a, b) => {
      if (a.loc.floor !== null && b.loc.floor !== null) return a.loc.floor - b.loc.floor;
      if (a.loc.floor !== null) return -1;
      return 1;
    })
    .map(({ loc, events }) => ({
      key: `__loc_${loc.key}`,
      label: loc.label,
      emoji: loc.emoji,
      categories: [],
      locationKey: loc.key,
      floor: loc.floor,
      events
    }));

  const groups = [
    { key: '__all', label: 'Full Monthly Digest', emoji: '📰', categories: [], locationKey: null, floor: null, events: allPending },
    ...categoryGroups,
    ...locationGroups
  ];

  // SSE setup
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders();

  const sendSSE = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  // Send phase manifest upfront so the UI can render the tracker
  sendSSE({ phases: groups.map(g => ({ key: g.key, label: g.label, emoji: g.emoji, count: g.events.length })) });

  try {
    for (let i = 0; i < groups.length; i++) {
      const group = groups[i];
      sendSSE({ phaseStart: true, phaseKey: group.key, phase: group.label, emoji: group.emoji, phaseNum: i + 1, total: groups.length });

      const focusLabel = group.key === '__all' ? null : group.label;
      const userMessage = buildUserMessage(group.events, monthYear, focusLabel);
      const { content: generated, provider } = await generateWithFallback(userMessage, sendSSE);

      const fullContent = generated + '\n\n─────────────────────────────────\n\n' + FIXED_FOOTER;

      const newsletters = readData('newsletters');
      const newsletter = {
        id: Date.now() + i,
        monthYear,
        generatedAt: new Date().toISOString(),
        provider,
        categories: group.categories,
        locationKey: group.locationKey || null,
        floor: group.floor !== undefined ? group.floor : null,
        eventIds: group.events.map(e => e.id),
        eventCount: group.events.length,
        content: fullContent
      };
      newsletters.unshift(newsletter);
      writeData('newsletters', newsletters);

      sendSSE({ phaseDone: true, phaseKey: group.key, phase: group.label, emoji: group.emoji, phaseNum: i + 1, total: groups.length });
      console.log(`[generate] ✓ ${group.label} (${group.events.length} events) via ${provider}`);
    }

    // Mark all pending events as processed after full run
    const eventsData = readData('events');
    const processedSet = new Set(allPending.map(e => e.id));
    eventsData.forEach(e => { if (processedSet.has(e.id)) e.processed = true; });
    writeData('events', eventsData);

    sendSSE({ done: true, count: groups.length, monthYear });
    res.end();

  } catch (err) {
    console.error('[generate] Error:', err.message);
    sendSSE({ error: err.message });
    res.end();
  }
});

// ── HTML pages ─────────────────────────────────────────────────────────────────
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/clear-data', (req, res) => res.sendFile(path.join(__dirname, 'clear-data.html')));

// ── Monthly cron (opt-in via AUTO_GENERATE=true) ───────────────────────────────
if (process.env.AUTO_GENERATE === 'true') {
  cron.schedule('0 9 1 * *', () => {
    console.log('[cron] Auto-generating monthly newsletter...');
    const http = require('http');
    const payload = JSON.stringify({});
    const cronReq = http.request({
      hostname: '127.0.0.1', port: PORT,
      path: '/api/generate', method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
    }, cronRes => { cronRes.resume(); cronRes.on('end', () => console.log('[cron] Done.')); });
    cronReq.on('error', err => console.error('[cron] Error:', err.message));
    cronReq.write(payload);
    cronReq.end();
  });
  console.log('⏰ Auto-generate cron active — 1st of every month at 9:00 AM');
}

// ── Start ──────────────────────────────────────────────────────────────────────
app.listen(PORT, '127.0.0.1', () => {
  console.log(`\n✓  Frontier Tower Newsletter  →  http://localhost:${PORT}`);
  console.log(`   AI provider: ${hasAnthropic ? 'Anthropic (claude-opus-4-6)' : hasOpenAI ? 'OpenAI (gpt-4o)' : '⚠ NONE — set a key in .env'}`);
  if (hasAnthropic && hasOpenAI) {
    console.log('   Fallback: OpenAI (gpt-4o) if Anthropic fails');
  }
  console.log('');
});
