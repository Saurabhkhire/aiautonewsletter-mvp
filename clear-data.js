// Run with: npm run clear
const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, 'data');
const files = { events: path.join(DATA_DIR, 'events.json'), newsletters: path.join(DATA_DIR, 'newsletters.json') };

Object.entries(files).forEach(([name, file]) => {
  fs.writeFileSync(file, '[]');
  console.log(`✓ Cleared ${name}`);
});

console.log('\n  All data reset.\n');
