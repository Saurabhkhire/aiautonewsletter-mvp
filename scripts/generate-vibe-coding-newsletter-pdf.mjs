/**
 * Sample Vibe Coding digest as PDF (illustrative — same narrative style as the app).
 * Run: npm run doc:vibe-pdf
 */

import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'docs');
const outFile = path.join(outDir, 'Vibe-Coding-Newsletter-Sample.pdf');

const sections = [
  {
    head: 'March 2026 — Vibe Coding at Frontier Tower',
    body: `The tower's build nights kept getting louder — not in volume, but in output. This month we ran seven open sessions focused on agents, shipping, and the messy middle between idea and running code. Below is how it felt from the inside.`
  },
  {
    head: 'Web plumbing that does not embarrass you',
    body: `On March 19, the 10th Floor Annex filled with people who had stalled the moment an app needed real auth, a Stripe flow, or a schema that made sense. The room worked through the "boring" layer that turns demos into products — logins that hold up, payments that survive demo day, and databases you can explain out loud. By the end, several attendees had unblocked projects that had sat in "I'll fix the plumbing later" for weeks.`
  },
  {
    head: 'Momentum beats more features',
    body: `March 20 was about closing the loop. The brief was simple: leave with something running. People brought half-finished repos, vague intentions, and long backlogs — and the night was structured around systems that turn intent into a shipped artifact before you overthink it. The energy peaked when side conversations turned into paired sprints at the same table.`
  },
  {
    head: 'Harnesses: when the agent can actually do things',
    body: `On March 21 the conversation shifted from "it wrote the function" to "it ran the function." The group wired sandboxes, tool calls, and memory patterns so agents could execute, check results, and carry state — the infrastructure that stops chat from dead-ending at text. First-timers said the wall they had hit finally had a name.`
  },
  {
    head: 'Orchestration without you as middleware',
    body: `March 23 was coordination night — brokers, discovery, and canvases where agents could see each other instead of living in isolated threads. The goal was to shrink the copy-paste tax: less you in the middle, more structure the agents can actually use. People left with setups they could run again at home.`
  },
  {
    head: 'Building while the ground moves',
    body: `March 25 pulled no punches on pace of change. The room treated disruption as a design input: bring a workflow you know, stress-test whether the old version still wins, and rebuild in the open if it doesn't. Laptops stayed open; the output was prototypes, not slides.`
  },
  {
    head: 'Team agents, shipped together',
    body: `March 27 was team night — multi-agent flows, shared context, and handoffs that do not require you to babysit every step. The stack in the room leaned on tools people already trust, with repos to fork and neighbors who had shipped similar systems before. The through-line: coordination is the product.`
  },
  {
    head: 'Winning when code is table stakes',
    body: `March 29 closed the month with hackathon craft — scoping fast, demos that land in three minutes, and the meta-game when everyone has the same generators. The exercise was pressure on purpose: idea to something you can show, with feedback from people who have been in the judging seat.`
  },
  {
    head: 'What is next',
    body: `Vibe Coding Nights continue at Frontier Tower. Grab a seat, bring the stuck project, and ship with the room. Citizenship and space: frontiertower.io/apply · Series home: vibecodingnights.com`
  }
];

if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 56, bottom: 56, left: 56, right: 56 },
  info: {
    Title: 'Vibe Coding Newsletter — March 2026 (Sample)',
    Author: 'Frontier Tower Newsletter MVP',
    Subject: 'Sample Vibe Coding digest PDF',
    Keywords: 'Frontier Tower, Vibe Coding, newsletter'
  }
});

const stream = fs.createWriteStream(outFile);
doc.pipe(stream);

doc.font('Helvetica-Bold').fontSize(18).text('Frontier Tower', { align: 'center' });
doc.moveDown(0.2);
doc.font('Helvetica').fontSize(11).fillColor('#666666').text('Sample digest — Vibe Coding series (illustrative PDF)', { align: 'center' });
doc.fillColor('#000000');
doc.moveDown(1.2);

for (const block of sections) {
  const h = block.head;
  const need = doc.heightOfString(h, { width: doc.page.width - 112, lineGap: 2 });
  if (doc.y + need + 120 > doc.page.height - doc.page.margins.bottom) doc.addPage();

  doc.font('Helvetica-Bold').fontSize(12.5).text(h, { lineGap: 2 });
  doc.moveDown(0.35);
  doc.font('Helvetica').fontSize(10.5).text(block.body, {
    align: 'left',
    lineGap: 3,
    width: doc.page.width - 112
  });
  doc.moveDown(0.85);
}

doc.moveDown(0.5);
doc.font('Helvetica-Oblique').fontSize(9).fillColor('#444444').text(
  'This PDF is a standalone sample for documentation. Generated newsletters in the app use your live event data and AI output.',
  { width: doc.page.width - 112 }
);

doc.end();

await new Promise((resolve, reject) => {
  stream.on('finish', resolve);
  stream.on('error', reject);
});

console.log('Wrote', outFile);
