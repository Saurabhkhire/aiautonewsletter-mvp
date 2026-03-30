/**
 * Fetch a public Luma event page and extract structured fields from __NEXT_DATA__.
 * No Apify required — uses the same JSON the Luma web app hydrates from.
 */

function normalizeLumaInput(input) {
  const raw = String(input || '').trim();
  if (!raw) return null;
  try {
    const u = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    const host = u.hostname.replace(/^www\./i, '');
    if (!/^luma\.com$/i.test(host) && !/^lu\.ma$/i.test(host)) return null;
    let path = u.pathname;
    if (path.length > 1 && path.endsWith('/')) path = path.slice(0, -1);
    if (!path || path === '/') return null;
    return `${u.protocol}//${host}${path}`;
  } catch {
    return null;
  }
}

function extractNextDataJson(html) {
  const m = html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
  if (!m) return null;
  try {
    return JSON.parse(m[1]);
  } catch {
    return null;
  }
}

/** Flatten Luma / ProseMirror-style doc to plain text for description & announcements heuristics */
function proseMirrorToPlainText(node, depth = 0) {
  if (!node) return '';
  if (node.type === 'text') return node.text || '';
  if (!Array.isArray(node.content)) return '';

  const children = node.content.map((c) => proseMirrorToPlainText(c, depth + 1)).join('');

  switch (node.type) {
    case 'paragraph':
    case 'heading':
      return children.trim() ? `${children.trim()}\n\n` : '';
    case 'bulletList':
    case 'orderedList':
      return node.content
        .map((li) => {
          const t = proseMirrorToPlainText(li, depth + 1).replace(/\n\n/g, ' ').trim();
          return t ? `• ${t}` : '';
        })
        .filter(Boolean)
        .join('\n') + '\n\n';
    case 'listItem':
      return node.content.map((c) => proseMirrorToPlainText(c, depth + 1)).join('');
    case 'horizontal_rule':
      return '\n---\n';
    case 'doc':
      return node.content.map((c) => proseMirrorToPlainText(c, depth + 1)).join('');
    default:
      return node.content.map((c) => proseMirrorToPlainText(c, depth + 1)).join('');
  }
}

function formatLocalRange(startIso, endIso, timeZone, address) {
  const tz = timeZone || 'America/Los_Angeles';
  const start = new Date(startIso);
  const end = endIso ? new Date(endIso) : null;

  const dateOpts = { timeZone: tz, month: 'long', day: 'numeric', year: 'numeric' };
  const timeOpts = { timeZone: tz, hour: 'numeric', minute: '2-digit' };

  const datePart = new Intl.DateTimeFormat('en-US', dateOpts).format(start);
  const startTime = new Intl.DateTimeFormat('en-US', timeOpts).format(start);
  let timePart = startTime;
  if (end && !Number.isNaN(end.getTime())) {
    const endTime = new Intl.DateTimeFormat('en-US', timeOpts).format(end);
    const sameDay =
      new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric' }).format(start) ===
      new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric' }).format(end);
    timePart = sameDay ? `${startTime} – ${endTime}` : `${startTime} – ${endTime}`;
  }

  const place = address ? ` – ${address}` : '';
  return `${datePart}, ${timePart}${place}`;
}

function splitDescriptionAndAnnouncements(fullText) {
  const t = fullText.trim();
  if (!t) return { description: '', announcements: '' };

  let cut = t.length;
  const hardCuts = [
    '\n---\n',
    '\n\n---\n',
    'This event is hosted at the Frontier Tower:',
    'Apply here for founding citizenship:'
  ];
  for (const needle of hardCuts) {
    const i = t.indexOf(needle);
    if (i !== -1 && i < cut) cut = i;
  }

  let description = t.slice(0, cut).trim();
  let announcements = t.slice(cut).trim();
  announcements = announcements.replace(/^[\s\n─-]+/, '').trim();

  description = description
    .replace(/\n---+\n?$/g, '')
    .replace(/([.!?])\s*(https?:\/\/\S+)/g, '$1\n$2')
    .replace(/([.!?])([a-zA-Z][a-zA-Z0-9.-]+\.[a-z]{2,})/g, '$1\n$2')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/\n*[\w.-]+\.(?:com|io|org)\/?\s*-*\s*$/i, '')
    .replace(/[\w.-]+\.(?:com|io|org)\/?\s*-+\s*$/i, '')
    .replace(/\n*-+$/g, '')
    .trim();

  return { description, announcements };
}

/**
 * @param {string} pageUrl - Full https://luma.com/... URL
 * @param {object} [opts]
 * @param {string} [opts.category] - default 'vibecoding'
 */
async function scrapeLumaEventPage(pageUrl, opts = {}) {
  const category = opts.category || 'vibecoding';
  const res = await fetch(pageUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      Accept: 'text/html,application/xhtml+xml'
    },
    redirect: 'follow'
  });

  if (!res.ok) {
    const err = new Error(`Luma page returned ${res.status}`);
    err.status = res.status;
    throw err;
  }

  const html = await res.text();
  const next = extractNextDataJson(html);
  const initial = next?.props?.pageProps?.initialData;
  if (!initial || initial.kind !== 'event' || !initial.data) {
    const err = new Error('Could not find event data on this page (not a Luma event URL?)');
    err.code = 'PARSE';
    throw err;
  }

  const data = initial.data;
  const ev = data.event;
  if (!ev?.name) {
    const err = new Error('Event payload missing name');
    err.code = 'PARSE';
    throw err;
  }

  const address = ev.geo_address_info?.address || '';
  const timeZone = ev.timezone || data.calendar?.timezone || 'America/Los_Angeles';
  const datetime = formatLocalRange(ev.start_at, ev.end_at, timeZone, address);

  const hosts = Array.isArray(data.hosts) ? data.hosts.map((h) => h.name).filter(Boolean) : [];
  const host = hosts.length ? hosts.join(', ') : (data.calendar?.name || '');

  let description = '';
  if (data.description_mirror && typeof data.description_mirror === 'object') {
    description = proseMirrorToPlainText(data.description_mirror).replace(/\n{3,}/g, '\n\n').trim();
  }

  const { description: descBody, announcements } = splitDescriptionAndAnnouncements(description);
  const finalDescription = descBody || description.slice(0, 2000);

  const ticketType = Array.isArray(data.ticket_types) ? data.ticket_types[0] : null;
  const registered =
    ticketType?.num_tickets_registered ??
    ticketType?.num_guests ??
    data.guest_count ??
    data.ticket_count ??
    0;

  const eventPayload = {
    name: ev.name.replace(/\s*·\s*Luma\s*$/i, '').trim(),
    category,
    datetime,
    host,
    description: finalDescription,
    blasts: [],
    signedUp: registered ? String(registered) : '',
    attended: '',
    announcements: announcements || '',
    source: 'luma',
    lumaUrl: pageUrl.split('?')[0],
    lumaApiId: data.api_id || ev.api_id || null,
    lumaEventSlug: ev.url || null
  };

  return eventPayload;
}

module.exports = {
  normalizeLumaInput,
  scrapeLumaEventPage,
  proseMirrorToPlainText
};
