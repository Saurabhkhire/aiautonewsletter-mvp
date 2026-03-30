// Run with: node seed-events.js
// Adds 5 demo events to data/events.json for testing

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const EVENTS_FILE = path.join(DATA_DIR, 'events.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const existing = (() => {
  try { return JSON.parse(fs.readFileSync(EVENTS_FILE, 'utf8')); }
  catch { return []; }
})();

const demoEvents = [
  {
    id: Date.now() + 1,
    name: 'Rooftop Mixer',
    datetime: 'March 7, 7:00 PM – 18th Floor Sky Lounge',
    host: 'The Frontier Team',
    description: 'A casual evening mixer bringing together new applicants, current citizens, and curious neighbors. Good music, better conversations, and the best view in the city.',
    blasts: [
      'DJ set by member Carlo ran until midnight',
      '3 new founding citizens signed up on the spot',
      'Surprise pizza drop from the 8th floor kitchen crew',
      'Two members announced a new co-working project launching next month'
    ],
    signedUp: '42',
    attended: '38',
    announcements: 'Monthly office hours are now every Tuesday 10 AM–12 PM on Floor 4.',
    processed: false,
    addedAt: new Date().toISOString()
  },
  {
    id: Date.now() + 2,
    name: 'Founders Fireside — Open Q&A',
    datetime: 'March 12, 6:30 PM – Floor 3 Commons',
    host: 'Frontier Tower Core Team',
    description: 'An open, unscripted conversation with the founding team. Citizens and applicants asked anything — governance model, citizenship tiers, how decisions get made, what\'s coming next.',
    blasts: [
      'Over 20 questions submitted in advance via the community board',
      'Governance voting pilot officially announced for Q2',
      'The "Floor Fund" community micro-grant program teased for the first time',
      'Recording published to the members portal within 24 hours'
    ],
    signedUp: '55',
    attended: '51',
    announcements: 'Governance voting pilot will begin in April — all active citizens eligible to participate.',
    processed: false,
    addedAt: new Date().toISOString()
  },
  {
    id: Date.now() + 3,
    name: 'Movement Floor Launch Party',
    datetime: 'March 18, 5:00 PM – Floor 6 Movement Studio',
    host: 'Anna K. & the Wellness Collective',
    description: 'Grand opening of the newly built movement floor — yoga, stretching, and functional fitness space now available to all citizens 24/7. The launch party included a guided flow session followed by a social hour.',
    blasts: [
      'Over 60 people attended the opening flow session led by Anna',
      'Equipment sponsors gifted 4 new kettlebell sets and resistance bands',
      'Sign-up sheet for recurring Tuesday morning yoga filled in under 10 minutes',
      'Wall mural painted live by resident artist Demi during the party'
    ],
    signedUp: '65',
    attended: '61',
    announcements: 'Movement floor is now open 24/7 — access via your citizen keycard. Book group sessions through the app.',
    processed: false,
    addedAt: new Date().toISOString()
  },
  {
    id: Date.now() + 4,
    name: 'Demo Day — Citizen Projects Showcase',
    datetime: 'March 22, 4:00 PM – Floor 9 Event Space',
    host: 'Community Committee',
    description: 'Five community members pitched projects they\'ve been building inside the tower — from a shared tool library to a local food sourcing network. Each had 5 minutes to present and 5 minutes for Q&A.',
    blasts: [
      'Tool library project received 18 pledges from citizens on the spot',
      'Food sourcing network signed up 12 floors as beta participants',
      'One project — a community radio station — got a standing ovation',
      'The Floor Fund announced its first 3 grant recipients totaling $4,500'
    ],
    signedUp: '48',
    attended: '44',
    announcements: 'Next Demo Day is in June. Submit your project idea to the community board by May 1st.',
    processed: false,
    addedAt: new Date().toISOString()
  },
  {
    id: Date.now() + 5,
    name: 'Late Night Study & Work Session',
    datetime: 'March 28, 9:00 PM – Floor 4 Co-working Space',
    host: 'Open / Self-organized',
    description: 'A recurring late-night work session that has become an unofficial Frontier Tower tradition. No agenda, no speakers — just focused people working on their own things together. Coffee provided.',
    blasts: [
      '23 people showed up across the night, some staying past 2 AM',
      'Two startup teams had their first cross-pollination conversation here',
      'Member Priya finished and shipped her freelance project live at the session',
      'Overwhelmingly positive feedback — now officially on the monthly calendar'
    ],
    signedUp: '0',
    attended: '23',
    announcements: 'Late Night Work Sessions are now every last Friday of the month. No sign-up needed — just show up.',
    processed: false,
    addedAt: new Date().toISOString()
  }
];

const updated = [...existing, ...demoEvents];
fs.writeFileSync(EVENTS_FILE, JSON.stringify(updated, null, 2));

console.log(`\n✓ Added ${demoEvents.length} demo events to data/events.json`);
console.log(`  Total events now: ${updated.length}\n`);
demoEvents.forEach(e => console.log(`  • ${e.name} — ${e.datetime}`));
console.log('\n  Open http://localhost:3000 to see them.\n');
