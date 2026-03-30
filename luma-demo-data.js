// Demo events simulating Luma pulls for Frontier Tower (includes 7 real Vibe Coding nights)
// All set to processed: false so they appear as pending

const now = new Date();
let id = Date.now();
const nextId = () => id += 7;

const events = [

  // ── PARTY / HAPPY HOUR ─────────────────────────────────────────────────────
  {
    name: 'Sky Lounge Kickoff Happy Hour',
    category: 'party',
    datetime: 'March 1, 6:00 PM – Floor 18 Sky Lounge',
    host: 'The Frontier Team',
    description: 'The first happy hour of March — a chance to shake off February and meet the new cohort of citizens joining this month. Cold drinks, warm vibes, and the best view in the city.',
    blasts: [
      '61 people crammed into the Sky Lounge — unofficial record',
      'New citizen onboarding manager Lena hosted a surprise intro game',
      'Three spontaneous collaborations started at the bar by 8 PM'
    ],
    signedUp: '55', attended: '61',
    announcements: 'Sky Lounge is now open every Friday from 5 PM. No booking needed.'
  },
  {
    name: 'Friday Kitchen Party',
    category: 'party',
    datetime: 'March 8, 7:00 PM – Floor 8 Kitchen & Dining',
    host: 'Floor 8 Community Kitchen Crew',
    description: 'An impromptu party in the communal kitchen that has become a Frontier tradition. Everyone brings something to share — drinks, food, ideas.',
    blasts: [
      'Member Ravi brought homemade biryani that disappeared in 12 minutes',
      'DJ corner set up by Carlo — kitchen-to-dancefloor pipeline activated',
      'New "Midnight Snack Club" announced for Tuesday nights'
    ],
    signedUp: '0', attended: '34',
    announcements: 'Community Kitchen open for group cooking sessions — book via the app.'
  },
  {
    name: 'Spring Welcome Celebration',
    category: 'party',
    datetime: 'March 20, 7:30 PM – Floor 9 Event Space',
    host: 'Frontier Tower Core Team',
    description: 'Marking the spring equinox with a full floor party. Live music, art installations from resident artists, and the launch of the spring programming calendar.',
    blasts: [
      'Resident artist Demi unveiled a new interactive wall installation',
      'Spring programming calendar dropped — 40+ events over the next 3 months',
      'Local band Overcast played a 90-minute live set to close the night'
    ],
    signedUp: '80', attended: '74',
    announcements: 'Spring Programming Calendar is live in the app. Over 40 events — filter by category to find yours.'
  },
  {
    name: 'New Citizen Welcome Party',
    category: 'party',
    datetime: 'March 4, 6:30 PM – Floor 3 Commons',
    host: 'Citizen Onboarding Team',
    description: 'A dedicated party for the 12 new citizens joining Frontier Tower this month. Old citizens introduced themselves, shared their stories, and made the new faces feel at home fast.',
    blasts: [
      '12 new citizens officially welcomed with personalized intro cards',
      'Speed introductions format worked — everyone knew everyone by the second hour',
      'Two new citizens already booked event space for their own projects within 48 hours'
    ],
    signedUp: '45', attended: '41',
    announcements: 'New citizen buddy program launching next month — apply to be a buddy.'
  },
  {
    name: 'End of Quarter Rooftop Party',
    category: 'party',
    datetime: 'March 29, 7:00 PM – Rooftop Terrace',
    host: 'Open — Community Organized',
    description: 'Q1 close-out on the rooftop. Celebrate wins, reflect on the quarter, and set intentions for Q2. Sunset views, music, and the full tower energy.',
    blasts: [
      'Sunset over the skyline at 7:43 PM — best timing of the year so far',
      'Citizens shared wins via a live screen — 30+ personal and project milestones posted',
      'Q2 project pledges board filled with 22 new commitments'
    ],
    signedUp: '70', attended: '66',
    announcements: 'Q2 starts April 1 — governance voting pilot goes live.'
  },
  {
    name: 'Late Friday Happy Hour',
    category: 'party',
    datetime: 'March 15, 5:00 PM – Floor 18 Sky Lounge',
    host: 'Self-organized',
    description: 'Spontaneous end-of-week wind-down. No agenda, no schedule. Just the sky lounge, good company, and whatever conversations happen naturally.',
    blasts: [
      'Over 40 people showed up with zero formal invitations',
      'Three investor-founder intros happened organically',
      'Ended with a group dinner on Floor 8 — 18 people stayed'
    ],
    signedUp: '0', attended: '43',
    announcements: ''
  },

  // ── MIXER ─────────────────────────────────────────────────────────────────
  {
    name: 'Founders & Builders Mixer',
    category: 'mixer',
    datetime: 'March 5, 6:30 PM – Floor 3 Commons',
    host: 'Community Committee',
    description: 'A structured mixer connecting the builders and founders in the tower. Speed-intro format — 3 minutes per pair, rotating every bell. No pitching, just genuine connection.',
    blasts: [
      '28 attendees rotated through 8+ conversations each',
      'Five post-mixer co-working arrangements booked before the night ended',
      'Most popular opener: "What are you building and what\'s blocking you right now?"'
    ],
    signedUp: '30', attended: '28',
    announcements: 'Monthly Founders Mixer is now permanent — first Wednesday of every month.'
  },
  {
    name: 'Creative Industries Mixer',
    category: 'mixer',
    datetime: 'March 11, 6:00 PM – Floor 9 Event Space',
    host: 'Demi + Arts Committee',
    description: 'Bringing together designers, writers, photographers, filmmakers, and musicians in the tower. Portfolio sharing, live demos, and open conversation about the creative industries.',
    blasts: [
      'Pop-up portfolio wall set up — 14 creators showcased work',
      'Filmmaker & musician duo met and are already talking about a collab',
      'New "Creative Hours" informal weekly gathering announced'
    ],
    signedUp: '38', attended: '35',
    announcements: 'Creative Hours every Thursday 4–6 PM on Floor 3. Drop in, bring work.'
  },
  {
    name: 'International Citizens Mixer',
    category: 'mixer',
    datetime: 'March 13, 7:00 PM – Floor 8 Dining Area',
    host: 'Frontier Tower Global Community',
    description: 'Celebrating the 27 nationalities inside Frontier Tower. Each attendee brought a dish or a story from their home country. Food table spanned 5 continents.',
    blasts: [
      '22 nationalities represented in one room',
      'Food table had 18 dishes — ran out of the Japanese okonomiyaki in 8 minutes',
      'Language bingo card was a huge hit — winner spoke 3 languages'
    ],
    signedUp: '50', attended: '47',
    announcements: 'Language Exchange Night coming March 27 — all skill levels welcome.'
  },
  {
    name: 'Women Founders Mixer',
    category: 'mixer',
    datetime: 'March 6, 6:30 PM – Floor 4 Focus Lounge',
    host: 'Elena + Women in Tech @ Frontier',
    description: 'A safe, energetic space for women founders and operators in the tower. Candid conversations about fundraising, team building, and navigating startup ecosystems.',
    blasts: [
      '19 attendees — more than double the previous edition',
      'Panel segment: 3 founders shared their fundraising realities unfiltered',
      'New monthly Slack channel spun up for ongoing conversation'
    ],
    signedUp: '22', attended: '19',
    announcements: 'Monthly Women Founders Mixer is now on the calendar — second Thursday.'
  },
  {
    name: 'Tech & Design Mixer',
    category: 'mixer',
    datetime: 'March 19, 6:00 PM – Floor 5 Maker Space',
    host: 'Product & Design Guild',
    description: 'Breaking the silos between engineers and designers in the tower. Live product critiques, show-and-tells, and cross-functional conversations.',
    blasts: [
      'Three live product critiques — brutal, honest, and incredibly useful',
      'Developer-designer pair from the mixer already started a side project together',
      'Tower-wide design system for internal tools proposed and got 12 volunteers'
    ],
    signedUp: '34', attended: '30',
    announcements: 'Product & Design Guild meets the first Monday of each month.'
  },
  {
    name: 'Investor & Builder Speed Networking',
    category: 'mixer',
    datetime: 'March 25, 5:30 PM – Floor 9 Event Space',
    host: 'Frontier Capital Network',
    description: 'Structured speed networking between 8 early-stage investors and 20 builders in the tower. 5-minute rotations, no pitches — just getting to know each other.',
    blasts: [
      '8 investors, 20 builders — 160 potential introduction pairs',
      'Three follow-up meetings booked within 24 hours of the event',
      'Investor takeaway: "The density of talent in this building is real"'
    ],
    signedUp: '28', attended: '26',
    announcements: 'Frontier Capital Network meets quarterly — next session in June.'
  },

  // ── HACKATHON ─────────────────────────────────────────────────────────────
  {
    name: '24-Hour AI Hackathon',
    category: 'hackathon',
    datetime: 'March 15–16, Starting 10 AM – Floor 5 Maker Space',
    host: 'Frontier Labs',
    description: 'A 24-hour sprint building AI-powered tools. Teams of 2–4 competed across three tracks: productivity tools, creative tools, and social infrastructure. Judges included three investors in the tower.',
    blasts: [
      '14 teams registered, 12 completed and presented',
      'Winning team built a real-time meeting summarizer — live demo shocked the judges',
      'Two teams announced they\'re turning their prototypes into actual products',
      'Tower-provided meals kept energy high throughout the night — 200 coffees consumed'
    ],
    signedUp: '48', attended: '46',
    announcements: 'Frontier Labs Hackathon goes bi-monthly — next one in May. Register early.'
  },
  {
    name: 'Civic Tech Sprint',
    category: 'hackathon',
    datetime: 'March 8–9, Starting 9 AM – Floors 4 & 5',
    host: 'Civic Tech Collective + Frontier Tower',
    description: 'A 32-hour hackathon focused on civic and community problems — transit, housing data, local government transparency. Open to residents and the public.',
    blasts: [
      '9 teams tackled real briefs from 3 local city departments',
      'Housing data visualization tool presented to an actual city planner who attended',
      'Media coverage: local tech blog covered the event',
      'One team already in conversations with a city council office post-event'
    ],
    signedUp: '36', attended: '34',
    announcements: 'Civic Tech Collective meets monthly in Frontier Tower — Floor 3, first Sunday.'
  },
  {
    name: 'Sustainable Tech Buildathon',
    category: 'hackathon',
    datetime: 'March 22, 10 AM – 10 PM – Floor 5',
    host: 'GreenStack Collective',
    description: 'A one-day sprint building technology solutions for sustainability challenges. Themes included renewable energy monitoring, food waste, and carbon footprint tracking.',
    blasts: [
      '11 teams built 11 functional prototypes in 12 hours',
      'Carbon calculator app won the crowd vote and is going open source',
      'Three sustainability-focused VCs joined as surprise judges',
      'Post-event: 6 attendees signed a charter to continue meeting monthly'
    ],
    signedUp: '40', attended: '37',
    announcements: 'GreenStack monthly meetup starts April 5 — Floor 3 Commons, 7 PM.'
  },
  {
    name: 'Mobile App Hackathon',
    category: 'hackathon',
    datetime: 'March 28, 10 AM – 8 PM – Floor 9',
    host: 'Mobile Dev Guild',
    description: 'One-day mobile-focused hackathon. Build anything — iOS, Android, or cross-platform. Judged on concept, execution, and demo quality. Open to all skill levels.',
    blasts: [
      'Youngest team: two 19-year-old college students who won first place',
      'Winning app: a local community swap/trade platform — working prototype in 10 hours',
      'Most creative: a soundscape app that maps city emotions using ambient audio',
      'Six teams still actively building post-hackathon'
    ],
    signedUp: '44', attended: '40',
    announcements: 'Mobile Dev Guild workshops start in April — weekly Thursdays on Floor 4.'
  },

  // ── WORKSHOP ──────────────────────────────────────────────────────────────
  {
    name: 'No-Code Tools for Non-Technical Founders',
    category: 'workshop',
    datetime: 'March 3, 2:00 PM – Floor 4 Workshop Room',
    host: 'Maria (Citizen, 3x founder)',
    description: 'Hands-on workshop covering the top no-code tools for building MVPs, automating workflows, and launching products without writing code. Live walkthroughs of Webflow, Notion, Make, and Airtable.',
    blasts: [
      '18 attendees, 90% had never used these tools before the session',
      'Three participants shipped a working landing page before the session ended',
      'Workshop materials and templates shared in the community Notion'
    ],
    signedUp: '20', attended: '18',
    announcements: 'No-Code Office Hours: Wednesdays 3–5 PM, Floor 4. Maria is your guide.'
  },
  {
    name: 'Fundraising Pitch Workshop',
    category: 'workshop',
    datetime: 'March 6, 3:00 PM – Floor 9 Presentation Room',
    host: 'Jake (Partner, early-stage VC)',
    description: 'A workshop from an investor\'s perspective — what makes a pitch land, what kills it in the first two slides, and how to tell a story that investors actually care about.',
    blasts: [
      '4 founders did live pitch practices with real-time feedback from Jake',
      '"Stop leading with the problem — lead with the insight" became the quote of the session',
      'Three attendees have investor meetings booked within two weeks'
    ],
    signedUp: '25', attended: '22',
    announcements: 'Jake holds monthly office hours in the tower — book via the community calendar.'
  },
  {
    name: 'Personal Finance & Equity Literacy',
    category: 'workshop',
    datetime: 'March 10, 6:00 PM – Floor 3 Commons',
    host: 'Priya (CFO, citizen)',
    description: 'For founders and early employees who got equity but don\'t fully understand it yet. Covered cap tables, vesting, dilution, 409A valuations, and tax implications — no jargon.',
    blasts: [
      '"I\'ve been an employee for 4 years and this is the first time equity actually makes sense to me"',
      'Bonus segment: common mistakes founders make when structuring equity with co-founders',
      'Session recorded and shared on the community portal with Priya\'s permission'
    ],
    signedUp: '30', attended: '28',
    announcements: 'Priya runs a quarterly "Finance Clinic" for tower citizens — sign up in the app.'
  },
  {
    name: 'Video Content Creation Workshop',
    category: 'workshop',
    datetime: 'March 12, 2:00 PM – Floor 9 Studio Space',
    host: 'Tom (Content Creator, 400K+ followers)',
    description: 'A practical workshop on creating short-form video that actually performs. Covered scripting, hooks, filming on a phone, editing in CapCut, and the psychology of viral content.',
    blasts: [
      'Every attendee created and recorded a 30-second video during the session',
      'Tom reviewed and gave feedback on 12 videos live',
      'Combined view count of post-workshop content: over 80K views in one week'
    ],
    signedUp: '22', attended: '20',
    announcements: 'Video lab open Fridays 12–2 PM — cameras, lighting, and editing stations available.'
  },
  {
    name: 'Public Speaking: Presence & Clarity',
    category: 'workshop',
    datetime: 'March 14, 4:00 PM – Floor 3 Commons',
    host: 'Sofia (Speech Coach)',
    description: 'A practical speaking workshop focused on commanding presence, structuring clear messages, and managing nerves on stage. Participants practiced live in front of the group with real feedback.',
    blasts: [
      '14 attendees, each spoke for 90 seconds live',
      'Most common feedback: "Slow down. You already know this."',
      'Confidence round 2 vs round 1 was visibly, dramatically different for every participant'
    ],
    signedUp: '16', attended: '14',
    announcements: 'Sofia\'s Toastmasters-style group starts March 28 — every other Friday, Floor 3.'
  },
  {
    name: 'Figma for Founders',
    category: 'workshop',
    datetime: 'March 17, 2:00 PM – Floor 4 Computer Lab',
    host: 'Ana (Product Designer, citizen)',
    description: 'A beginner-to-intermediate Figma workshop specifically for non-designers — founders, PMs, and engineers who want to communicate visually without needing a designer for everything.',
    blasts: [
      'All 16 attendees built a working wireframe for their own product during the session',
      '"I shipped a homepage design in an hour last night using what I learned" — attendee the next day',
      'Template library shared with all participants — 40 reusable Figma components'
    ],
    signedUp: '18', attended: '16',
    announcements: 'Design Office Hours: Tuesdays 3–5 PM with Ana. First come, first served.'
  },
  {
    name: 'Legal Basics for Startups',
    category: 'workshop',
    datetime: 'March 19, 5:00 PM – Floor 3 Commons',
    host: 'Marcus (Startup Lawyer, guest speaker)',
    description: 'The legal layer that most founders ignore until it\'s expensive. Marcus covered company formation, founder agreements, IP protection, employment contracts, and term sheet fundamentals.',
    blasts: [
      '"I wish I\'d had this in year one" — said by at least 5 people in the room',
      'Most asked question: co-founder equity splits and vesting schedules',
      'Marcus offered 30-min free consultations to all attendees — fully booked within 2 hours'
    ],
    signedUp: '35', attended: '32',
    announcements: 'Marcus is available for 1-on-1 sessions in the tower — book via the community portal.'
  },
  {
    name: 'AI Productivity Toolkit',
    category: 'workshop',
    datetime: 'March 24, 3:00 PM – Floor 4 Workshop Room',
    host: 'Yusuf (AI researcher, citizen)',
    description: 'A hands-on session covering the most practical AI tools for founders and knowledge workers. Covered Claude, GPT-4o, Perplexity, Cursor, and Notion AI — real workflows, real use cases.',
    blasts: [
      'Live demo: turned a rough idea into a full PRD in 8 minutes using AI',
      '20 attendees, 20 different AI use cases discovered during group exercises',
      'Post-workshop tool stack doc now lives in the community Notion'
    ],
    signedUp: '22', attended: '20',
    announcements: 'AI Working Group meets biweekly on Mondays, Floor 4, 6 PM. All levels welcome.'
  },

  // ── DEMO DAY ──────────────────────────────────────────────────────────────
  {
    name: 'March Citizen Demo Day',
    category: 'demo',
    datetime: 'March 22, 4:00 PM – Floor 9 Event Space',
    host: 'Community Committee',
    description: 'Six citizen projects presented live — 5 minutes to present, 5 minutes Q&A each. Audience voted on their favorites. Floor Fund grants announced at the end.',
    blasts: [
      'Six projects presented — tool library, food co-op, community radio, meditation app, housing co-op model, and a skill exchange platform',
      'Community radio project got a standing ovation and has 40 volunteer sign-ups',
      'Floor Fund awarded three grants totaling $6,000',
      'Two projects announced they\'re going from community project to actual startup'
    ],
    signedUp: '55', attended: '51',
    announcements: 'Next Demo Day is June. Submit your project idea by May 15.'
  },
  {
    name: 'Product Hunt Prep & Launch',
    category: 'demo',
    datetime: 'March 7, 10:00 AM – Floor 4 Co-working',
    host: 'Self-organized — Citizen Builders',
    description: 'A morning session for three citizens planning to launch on Product Hunt. Peer review of listings, screenshots, taglines, and launch strategies. Real-time feedback and editing.',
    blasts: [
      'Three products prepared for launch: two launched that day, one the following week',
      'Top product reached #3 Product of the Day — 1,400 upvotes',
      'Combined launch coverage resulted in 3 press mentions across tech media'
    ],
    signedUp: '10', attended: '9',
    announcements: 'Product launch support sessions available — post in the #builders Slack channel.'
  },
  {
    name: 'Side Project Gallery Walk',
    category: 'demo',
    datetime: 'March 16, 3:00 PM – Floor 3 Commons',
    host: 'Open — Self-submitted',
    description: 'An informal gallery format where citizens set up a "station" for their side project — physical or digital — and other citizens walk through and give feedback at their own pace.',
    blasts: [
      '11 side projects on show — from apps to physical products to community initiatives',
      'Longest conversation: 45 minutes around a modular furniture project for small spaces',
      'Three attendees decided to turn their side projects into full pitches after the feedback'
    ],
    signedUp: '30', attended: '27',
    announcements: 'Gallery Walk is now monthly — last Sunday of the month.'
  },
  {
    name: 'Early Stage Investor Showcase',
    category: 'demo',
    datetime: 'March 27, 5:00 PM – Floor 9',
    host: 'Frontier Capital Network',
    description: 'Five early-stage companies in the tower presented to a room of 6 active investors. Format: 8-minute pitch + 7-minute Q&A. No gimmicks, no nonsense.',
    blasts: [
      'Five pitches, five different industries — health, fintech, climate, consumer, dev tools',
      'Two companies received term sheet interest within 72 hours',
      '"Best pitch quality I\'ve seen at an event this size" — investor comment'
    ],
    signedUp: '40', attended: '37',
    announcements: 'Frontier Capital Network holds showcase events quarterly — applications open in May.'
  },

  // ── FIRESIDE CHAT ─────────────────────────────────────────────────────────
  {
    name: 'Governance Deep Dive — Q&A with Founders',
    category: 'fireside',
    datetime: 'March 12, 6:30 PM – Floor 3 Commons',
    host: 'Frontier Tower Core Team',
    description: 'An open, unscripted conversation with the founding team. Questions submitted in advance and live. Covered governance model, citizenship tiers, decision-making, and what\'s next.',
    blasts: [
      '22 questions answered across 90 minutes — nothing off the table',
      'Governance voting pilot officially announced: starting April 1',
      '"The Floor Fund" community grant program details revealed — $50K available annually',
      'Full session recording posted to the members portal within 24 hours'
    ],
    signedUp: '60', attended: '56',
    announcements: 'Governance voting pilot launches April 1. All active citizens will be emailed instructions.'
  },
  {
    name: 'VC Fireside: What We Actually Fund',
    category: 'fireside',
    datetime: 'March 18, 6:00 PM – Floor 9 Event Space',
    host: 'Jake (VC) + Frontier Community',
    description: 'A candid, no-filter conversation with an early-stage investor. What deals they actually do, what patterns they look for in founders, and what kills deals fast.',
    blasts: [
      '"Coachability is the single trait I care most about" — Jake, 20 minutes in',
      'Q&A ran 30 minutes over time because the questions were too good to stop',
      'Three attendees had follow-up meetings with Jake scheduled before leaving the room'
    ],
    signedUp: '45', attended: '42',
    announcements: 'Jake holds tower office hours quarterly. Next session in June — sign up early.'
  },
  {
    name: 'Community Leaders: How We Organize',
    category: 'fireside',
    datetime: 'March 20, 5:00 PM – Floor 3 Commons',
    host: 'Panel: 3 Community Organizers',
    description: 'Three community builders shared how they\'ve built lasting communities — one online, one physical, one hybrid. Focused on the practical: tools, rituals, conflict resolution.',
    blasts: [
      '"Communities die when the founding energy becomes the only energy" — biggest quote of the night',
      'Community dashboard tool built internally by one panelist now open-sourced',
      'Post-fireside community protocol document collaboratively drafted live'
    ],
    signedUp: '35', attended: '32',
    announcements: 'Community Building reading list compiled by panelists — now in the shared Notion.'
  },
  {
    name: 'Mental Health & High Performance',
    category: 'fireside',
    datetime: 'March 26, 6:30 PM – Floor 3 Commons',
    host: 'Dr. Yemi (Therapist + performance coach)',
    description: 'A rare open conversation about the mental health side of building. Burnout, imposter syndrome, the pressure of fundraising, and what actually works to maintain performance and wellbeing.',
    blasts: [
      'Most attended Fireside Chat of the year so far',
      '"I\'ve been waiting for this conversation" — said by multiple attendees',
      'Anonymous question box used for the first time — most honest questions all night',
      'Dr. Yemi offered 4 sessions for community members at reduced rates'
    ],
    signedUp: '50', attended: '48',
    announcements: 'Monthly mental health check-ins available via the community app — Dr. Yemi is available.'
  },

  // ── WELLNESS / MOVEMENT ───────────────────────────────────────────────────
  {
    name: 'Morning Yoga — Sun Series Week 1',
    category: 'wellness',
    datetime: 'March 4, 7:00 AM – Floor 6 Movement Studio',
    host: 'Anna K. (Yoga Instructor, citizen)',
    description: 'First session of the 4-week morning yoga series. Vinyasa flow designed for people who sit at computers all day. All levels welcome — mats provided.',
    blasts: [
      '14 people at 7 AM — more than anyone expected',
      '"My back hasn\'t felt this good in years" — participant text to Anna at 9 AM',
      'Week 2 already fully booked before the session ended'
    ],
    signedUp: '16', attended: '14',
    announcements: 'Morning Yoga runs every Tuesday and Thursday, 7 AM — Floor 6. Free for citizens.'
  },
  {
    name: 'Community Run — City Streets',
    category: 'wellness',
    datetime: 'March 9, 7:30 AM – Lobby Meetup',
    host: 'Run Club (self-organized)',
    description: 'A 5K run through the city starting from the tower lobby. Varied pace groups — from casual jog to competitive. Followed by coffee and breakfast in the tower.',
    blasts: [
      '19 runners across all fitness levels — fastest group did 5K in 22 minutes',
      'New Saturday breakfast tradition born — 12 stayed for the post-run spread',
      'Route mapped and shared — Sunday solo run option added for week 2'
    ],
    signedUp: '20', attended: '19',
    announcements: 'Run Club meets every Sunday, 7:30 AM — all paces welcome, just show up.'
  },
  {
    name: 'Breathwork & Ice Bath Night',
    category: 'wellness',
    datetime: 'March 13, 7:00 PM – Floor 6 Movement Studio',
    host: 'Ben (Wim Hof Method Certified)',
    description: 'A breathwork and cold therapy session led by certified practitioner Ben. 45 minutes of guided breathing followed by optional cold water immersion for those ready.',
    blasts: [
      '22 attendees completed the breathwork — 14 took the cold plunge',
      '"I\'ve never felt more calm and awake simultaneously" — first-timer quote',
      'Three attendees signed up for Ben\'s 6-week cold therapy program'
    ],
    signedUp: '25', attended: '22',
    announcements: 'Monthly cold therapy nights — third Thursday. Ben\'s 6-week program is now open for enrollment.'
  },
  {
    name: 'Movement Floor: Advanced HIIT',
    category: 'wellness',
    datetime: 'March 21, 6:30 PM – Floor 6 Movement Studio',
    host: 'Marcus (Personal Trainer, citizen)',
    description: 'A high-intensity interval training class for people who want to push past their baseline. 45 minutes of structured work, small group format (max 12), with individual coaching.',
    blasts: [
      'All 12 spots filled within 20 minutes of posting',
      'Average heart rate peaked at 168 BPM — Marcus very pleased',
      'Waitlist of 15 people — second session added the following week'
    ],
    signedUp: '12', attended: '12',
    announcements: 'Advanced HIIT now bi-weekly. Waitlist signup in the app — Marcus also does 1-on-1 sessions.'
  },
  {
    name: 'Meditation & Sound Bath',
    category: 'wellness',
    datetime: 'March 27, 7:30 PM – Floor 6 Movement Studio',
    host: 'Leila (Meditation Teacher)',
    description: 'A 60-minute meditation session with live sound bath using crystal bowls. Designed to decompress after a heavy week. Lights low, phones off, full presence.',
    blasts: [
      '18 attendees — two fell asleep (Leila considers this a compliment)',
      '"The stress left my body" — attendee quote on the community board',
      'Voted the most relaxing event of the month in the community poll'
    ],
    signedUp: '20', attended: '18',
    announcements: 'Weekly sound bath every Thursday evening — Floor 6, 8 PM. Donation-based pricing.'
  },

  // ── COMMUNITY DINNER ──────────────────────────────────────────────────────
  {
    name: 'Sunday Founders Dinner',
    category: 'dinner',
    datetime: 'March 2, 7:00 PM – Floor 8 Dining Area',
    host: 'Floor 8 Kitchen Crew',
    description: 'A weekly long-table dinner for the founders and builders in the tower. Communal cooking, open conversation, no agenda. The kind of dinner that builds actual trust.',
    blasts: [
      '24 people around one very long table — first time the whole 8th floor table was full',
      'Menu: 5 dishes from 5 different member kitchens',
      'Two collaborations and one co-founding conversation started over dessert'
    ],
    signedUp: '24', attended: '24',
    announcements: 'Sunday Dinners run every week — Floor 8, 7 PM. Sign up by Friday to reserve a seat.'
  },
  {
    name: 'Cultural Exchange Potluck',
    category: 'dinner',
    datetime: 'March 16, 6:30 PM – Floor 8 Dining Area',
    host: 'Global Community Committee',
    description: 'Every guest brings a dish that means something to them. No rules on what to cook. The table becomes a map of where everyone\'s from, and where they\'re going.',
    blasts: [
      '18 dishes from 14 countries — the table looked like a United Nations buffet',
      'Recipe cards for every dish now in the community cookbook (started tonight)',
      'Best story of the night: member Kwame\'s grandmother\'s jollof rice recipe, told for 20 minutes'
    ],
    signedUp: '35', attended: '31',
    announcements: 'Community Cookbook project launched — submit your recipe via the community portal.'
  },
  {
    name: 'Full Moon Dinner — Floor 8',
    category: 'dinner',
    datetime: 'March 25, 7:30 PM – Floor 8 & Rooftop',
    host: 'Leila + Community Kitchen',
    description: 'A monthly ritual dinner aligned with the full moon. Part dinner, part gathering, part reflection. Started outdoors on the rooftop and moved to Floor 8 when the wind picked up.',
    blasts: [
      '26 people, candle-lit tables, no phones for the first hour',
      'Rooftop view of the full moon got everyone outside despite the cold',
      'Three people cried, one person proposed a toast that no one wanted to end'
    ],
    signedUp: '28', attended: '26',
    announcements: 'Full Moon Dinners are a standing monthly ritual — always the full moon date.'
  },
  {
    name: 'Gratitude & Goals Dinner',
    category: 'dinner',
    datetime: 'March 30, 7:00 PM – Floor 8 Dining Area',
    host: 'Community Wellbeing Team',
    description: 'End-of-quarter reflection dinner. Each person shared one thing they\'re grateful for and one intention for Q2. Low-key, high-meaning. Good food, good people.',
    blasts: [
      '20 people, 20 gratitudes, 20 intentions — all written on the community board',
      'Quietest dinner in months — the good kind of quiet',
      'Q1 wins collectively recognized — member milestones celebrated',
      'Q2 intentions board still up in the kitchen — adding to it daily'
    ],
    signedUp: '22', attended: '20',
    announcements: 'Q2 intention board is up in the kitchen — add yours.'
  },

  // ── SKILL SHARE ───────────────────────────────────────────────────────────
  {
    name: 'Photography & Visual Storytelling',
    category: 'skillshare',
    datetime: 'March 9, 3:00 PM – Floor 3 Commons',
    host: 'Nico (Photographer, 10 yrs)',
    description: 'Nico walked through the essentials of visual storytelling — composition, light, and the emotion behind great photography. Participants brought their phones and practiced live in the tower.',
    blasts: [
      'Group photo walk through the tower floors produced 60+ incredible shots',
      'Best shot of the day: a candid taken through the stairwell on Floor 7',
      'Community Instagram account (@frontiertower) feature of the month: Nico\'s curation of member work'
    ],
    signedUp: '18', attended: '16',
    announcements: 'Monthly photography walk — last Sunday. Submit your photos to @frontiertower.'
  },
  {
    name: 'Music Production Open Session',
    category: 'skillshare',
    datetime: 'March 16, 4:00 PM – Floor 5 Sound Studio',
    host: 'Carlo (Producer & DJ, citizen)',
    description: 'Carlo opened up the Floor 5 studio for an afternoon of collaborative music production. Beginners learned DAW basics. Experienced producers collaborated on a track live.',
    blasts: [
      'Full track produced live in 3 hours by a 4-person group — now on SoundCloud',
      'Studio was fully booked for the next 2 weeks after this session',
      '"I had no idea I could make music" — first-timer who produced their own beat'
    ],
    signedUp: '15', attended: '14',
    announcements: 'Music studio available to book via the app — 2-hour slots. Carlo runs beginner sessions monthly.'
  },
  {
    name: 'Cooking Together: Italian Night',
    category: 'skillshare',
    datetime: 'March 23, 5:00 PM – Floor 8 Kitchen',
    host: 'Giulia (Citizen, former chef)',
    description: 'Giulia led a hands-on cooking class making fresh pasta and tiramisu from scratch. Everyone participated. Everyone ate very well.',
    blasts: [
      '12 participants, 2 pasta shapes, 1 perfect tiramisu',
      '"Pasta is just flour and eggs. You were just scared." — Giulia to the group',
      'Voted the most fun event of March by a landslide in the community poll'
    ],
    signedUp: '12', attended: '12',
    announcements: 'Monthly cooking class with different cuisines — sign up for April\'s Korean night.'
  },
  {
    name: 'Language Exchange Night',
    category: 'skillshare',
    datetime: 'March 27, 7:00 PM – Floor 3 Commons',
    host: 'International Community Group',
    description: 'Speed-language-exchange format. 10-minute rotations. Everyone teaches a word, a phrase, or a concept from their language. 27 nationalities in the building make this extremely interesting.',
    blasts: [
      '22 attendees, 15 languages represented',
      'Most useful phrase learned: "I have no idea what I\'m doing" in 7 languages',
      'Japanese-Swahili language pair formed an ongoing weekly practice partnership'
    ],
    signedUp: '25', attended: '22',
    announcements: 'Language Exchange runs monthly — last Thursday. Multi-language Slack channels being created.'
  },

  // ── ART & CULTURE ─────────────────────────────────────────────────────────
  {
    name: 'Live Mural Commission — Floor 3',
    category: 'art',
    datetime: 'March 21–22, All Day – Floor 3 Commons',
    host: 'Arts Committee + Demi',
    description: 'Community-commissioned mural painted live over two days on the longest wall of Floor 3. Theme voted on by citizens: "Where are we going?" Demi worked live while people moved around her.',
    blasts: [
      '200+ hours of community decisions compressed into 2 days of painting',
      'Kids from a visiting school group added their own section — parents cried',
      'Mural documented in a short film now on the Frontier Tower YouTube channel'
    ],
    signedUp: '0', attended: '0',
    announcements: 'Public unveiling reception on April 1 — come see it finished.'
  },
  {
    name: 'Poetry & Spoken Word Night',
    category: 'art',
    datetime: 'March 18, 8:00 PM – Floor 3 Commons',
    host: 'Literary Circle @ Frontier',
    description: 'An open mic night for spoken word, poetry, and personal essays. Mix of prepared pieces and on-the-spot writing. No experience needed — first-timers actively encouraged.',
    blasts: [
      '11 performers — 6 had never performed publicly before',
      'Standing ovation for a poem about the experience of being an immigrant founder',
      'Recording of two pieces shared with permission — 4K views combined in one week'
    ],
    signedUp: '30', attended: '27',
    announcements: 'Poetry nights are monthly — open mic slots available, no sign-up needed.'
  },

  // ── FILM SCREENING ────────────────────────────────────────────────────────
  {
    name: 'Documentary Night: Future of Work',
    category: 'film',
    datetime: 'March 10, 7:30 PM – Floor 9 Screening Room',
    host: 'Culture Club',
    description: 'Screening of a documentary about remote work, co-living, and the future of how we organize our professional and personal lives. Q&A and open discussion followed.',
    blasts: [
      '24 people watched together — popcorn ran out in 15 minutes',
      'Post-film discussion went on for 90 minutes — nobody wanted to leave',
      'Three community members were featured in the documentary and weren\'t aware until the screening'
    ],
    signedUp: '28', attended: '24',
    announcements: 'Film nights are bi-monthly — vote on the next one in the community app.'
  },

  // ── LATE NIGHT ────────────────────────────────────────────────────────────
  {
    name: 'Late Night Co-working Session',
    category: 'latenight',
    datetime: 'March 7, 9:00 PM – Floor 4 Co-working',
    host: 'Open / Self-organized',
    description: 'Weekly late-night work session that has become a Frontier Tower ritual. No agenda, no talks — just focused humans working on their own things together. Coffee always running.',
    blasts: [
      '23 people across the night, some arriving as late as midnight',
      'Member Priya shipped a major feature at 1:47 AM to applause from the room',
      'Record: one pair worked together silently for 4 hours and then realized they\'d both been building the same feature for different products'
    ],
    signedUp: '0', attended: '23',
    announcements: 'Late Night Co-working every last Friday of the month. Just show up.'
  },
  {
    name: 'Night Owl Study Hall',
    category: 'latenight',
    datetime: 'March 14, 10:00 PM – Floor 2 Hot Desks',
    host: 'Self-organized',
    description: 'Late-night study and work session specifically for the night-owl crew — people who genuinely do their best thinking after 10 PM. Music, focus, and quiet presence.',
    blasts: [
      '16 people at 10 PM — floor was surprisingly full',
      'Pomodoro timer system introduced — 25 min work, 5 min social — worked well',
      'Community playlist curated live — now pinned in the #night-owls Slack channel'
    ],
    signedUp: '0', attended: '16',
    announcements: 'Night Owl Study Hall every other Friday — #night-owls Slack for reminders.'
  },

  // ── VIBE CODING (real Luma imports — chronological) ───────────────────────
  {
    name: 'Vibe Coding Night #20 // Web Dev... Auth, Stripe & Databases - Open Registration',
    category: 'vibecoding',
    datetime: 'March 19, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 10th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Eric Mockler, Michalis Vasileiadis',
    description: `Many apps die in the plumbing.

Not because the idea is bad. Because at some point you have to wire up auth, handle a payment, and figure out where to actually put the data—and suddenly the thing that was fun becomes a mess of docs tabs and stack traces.

That's what tonight is about.

We're building the scaffolding that makes real products real. Auth that doesn't embarrass you. Stripe flows that don't break at demo time. Database schemas you actually understand. The connective tissue between your idea and something you can hand to a user.

Bring whatever's stuck. A side project that stalled the moment you needed logins. A client build waiting on payments. A prototype that's still using localStorage like it's 2014. Come with the messy middle, and we'll work through it together.

This is a build session, not a lecture. People show up, sit down, and ship. You'll see rapid prototyping, questions shouted across tables, and demos at the end from people who had nothing two hours ago.

The only thing you need is the thing you want to make.

Who comes here AI engineers, developers, automation builders, and anyone who has a thing they haven't shipped yet. Experienced or just starting — you'll find your level.

What to bring A laptop. Your stuck project. Curiosity.`,
    blasts: [],
    signedUp: '7', attended: '6',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-20-web-development-aut',
    lumaApiId: 'evt-fy2aDm6eIGbucTQ',
    lumaEventSlug: 'vibe-coding-night-20-web-development-aut'
  },
  {
    name: 'Vibe Coding Night #21 // GET-SHIT-DONE - Open Registration',
    category: 'vibecoding',
    datetime: 'March 20, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 9th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Eric Mockler, Michalis Vasileiadis, Stephan Stowers, Connor Hood',
    description: `You have fifteen unfinished projects and a folder full of "I'll come back to this."

AI can write your code, scaffold your app, answer your questions in real time. Somehow the backlog keeps growing.

The bottleneck isn't capability anymore. It's momentum.

Tonight we're showing systems that close the loop — tools and workflows that take a vague intention and turn it into something running before you leave. We're not talking about Prefect configurations. We're talking about the actual shape of getting unstuck: scoping fast, delegating to agents deliberately, shipping the thing instead of perfecting the plan.

The space is open. The community's here. The only rule is you leave with something real.

Come ship something.`,
    blasts: [],
    signedUp: '12', attended: '11',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-21-get-shit-done',
    lumaApiId: 'evt-FdslV5zFC8SE19y',
    lumaEventSlug: 'vibe-coding-night-21-get-shit-done'
  },
  {
    name: 'Vibe Coding Night #22 // HARNESSES - Open Registration',
    category: 'vibecoding',
    datetime: 'March 21, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 9th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Eric Mockler, Michalis Vasileiadis, FT Front Desk',
    description: `Your agent can write code. Can it run it?

Right now, most AI workflows dead-end at text generation. The agent writes a function, hands it back to you, and waits. It can't execute what it wrote. It can't call an API to check if it worked. It can't remember what it learned yesterday.

A harness is what closes that loop. Execution sandboxes, tool calls, persistent memory — the infrastructure that turns a chatbot into something that actually does things.

Tonight we build harnesses. You'll wire up agents that can run their own code, reach into external services, and hold state across sessions. Vector databases, sandboxed execution, tool-use patterns — hands on, from scratch.

No prior experience with harnesses required. If you've been vibe coding and hit the wall where your agent can't do anything — that's exactly why this night exists.`,
    blasts: [],
    signedUp: '13', attended: '12',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-22-harnesses',
    lumaApiId: 'evt-bGlT7baG1vpAhcH',
    lumaEventSlug: 'vibe-coding-night-22-harnesses'
  },
  {
    name: 'Vibe Coding Night #23 // EXPLORING ORCHESTRATION - Open Registration',
    category: 'vibecoding',
    datetime: 'March 23, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 9th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Michalis Vasileiadis, Eric Mockler, Stephan Stowers',
    description: `Your agents are solipsists.

Each one thinks it's the only intelligence in the room. They build in parallel and contradict each other. They duplicate work you already finished two terminals ago. They get stuck and sit there, silently, while the agent next door has exactly the answer they need.

You're the nervous system. You copy-paste context between them, you check who's stalled, you hold the whole picture in your head because nothing else does. The more agents you run, the more you become the bottleneck in your own system.

This is a coordination problem. The same one that breaks every team, every protocol, every org that scales past what one person can hold. Your agents have the skill. They don't have the wiring.

Tonight we give them the wiring.

We're setting up claude-peers-mcp — a local broker that lets your Claude Code sessions discover each other and message in real time. They register. They see who's running. They talk. And we're walking through Pentagon (pentagon.run) — a spatial canvas where every agent has a soul file, a heartbeat, a memory, and a desk you can see. One screen. Complete awareness.

Come set it up live. Run a multi-agent workflow. Watch your agents find each other and negotiate without you in the middle. Or just bring your project and build — the space is open, the community's here.

The skill was never the bottleneck. The coordination was.`,
    blasts: [],
    signedUp: '9', attended: '8',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-23-exploring-orchestra',
    lumaApiId: 'evt-FlqIxoA3Jl2YoRs',
    lumaEventSlug: 'vibe-coding-night-23-exploring-orchestra'
  },
  {
    name: 'Vibe Coding Night #25 // THE F*CKENING IS HERE - Open Registration',
    category: 'vibecoding',
    datetime: 'March 25, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 9th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Eric Mockler, Michalis Vasileiadis, Mike Rice',
    description: `Six months ago you were explaining AI to your coworkers. Now your coworkers are replacing their workflows with it — and some of them are replacing you.

The fckening isn't a vibe. It's a timestamp. Industries that were "safe" six months ago are mid-disruption right now. The people who understand this aren't panicking — they're building. Ripping apart the process they know best and rebuilding it with the tools that just made the old version obsolete.

That's what tonight is.

Bring the industry you know. The workflow you've been doing manually. The thing you keep saying "AI can't do this" about. We're going to find out if that's still true — and if it's not, we're building the replacement. Live.

This isn't a discussion about "the transformative impact of AI." This is a room full of people with laptops open, shipping the thing that makes last month's process look quaint.

Come with a domain. Leave with a prototype.`,
    blasts: [],
    signedUp: '1', attended: '15',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-24-the-fckening-is-her',
    lumaApiId: 'evt-nFNa8FXxDZ8gh6x',
    lumaEventSlug: 'vibe-coding-night-24-the-fckening-is-her'
  },
  {
    name: 'Vibe Coding Night #26 // TEAM AGENTS - Open Registration',
    category: 'vibecoding',
    datetime: 'March 27, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 10th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Michalis Vasileiadis, Eric Mockler, Stephan Stowers',
    description: `You're talking to one agent. It does one thing. When you need it to do two things, you open a second chat and copy-paste between them like it's 2004.

That's not coordination. That's you being the middleware.

Tonight we're building agent teams. Not talking about them — building them. Agents that delegate to each other, share context, and finish what they started without you babysitting every handoff.

The stack: Anthropic Agents SDK, Claude models, and whatever agentic framework you want to wire in. We'll have repos to start from and people in the room who've already shipped multi-agent systems. Fork something. Break something. Ship something.

Brought your own project? Even better. Half the room will be building from the repos. The other half will be wiring agents into whatever they're already working on.

No talks. No panels. Just agents, time, and the question of what you can get them to do together.

Come build the team.`,
    blasts: [],
    signedUp: '13', attended: '12',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-25-team-agents',
    lumaApiId: 'evt-V5pSaZFsXru7aTo',
    lumaEventSlug: 'vibe-coding-night-25-team-agents'
  },
  {
    name: 'Vibe Coding Night #27 // WIN HACKATHONS - Open Registration',
    category: 'vibecoding',
    datetime: 'March 29, 2026, 7:00 PM – 9:00 PM – Frontier Tower @ 10th Floor Annex 995 Market Street, San Francisco',
    host: 'Frontier Tower, Rayyan Zahid, Michalis Vasileiadis, Eric Mockler',
    description: `The technical moat dissolved.

Everyone at the hackathon has Claude Code. Everyone has Cursor. Everyone can spin up a full-stack app in an hour. The code isn't the bottleneck anymore — and most people haven't realized what that means.

It means the winner isn't the best engineer in the room. It's the person who knew what to build before they opened a terminal. The one who scoped a problem in 10 minutes that took everyone else two hours to figure out was too big. The one whose demo made judges feel something in three minutes flat.

This is the meta-game. And nobody teaches it.

Tonight we're running it live. Bring a hackathon you're targeting, an idea you've been circling, or nothing at all. We'll scope it, kill the parts that don't matter, build the version that communicates, and demo it to the room before you leave.

Three hours. Idea to working demo. The same pressure, the same clock, the same "oh shit we need to present" energy — but with people around you who've been through it.

You don't win hackathons by writing more code. You win by building less — and knowing exactly which less.

Come ship the thing that wins.`,
    blasts: [],
    signedUp: '7', attended: '6',
    announcements: `This event is hosted at the Frontier Tower:

We are transforming a 16-floor tower in San Francisco into a self-governed vertical village—a hub for frontier technologies and creative arts. Tier-one labs presenting AI, Ethereum, biotech, neuroscience, longevity, robotics, makerspace, human flourishing, and arts & music. These floors will house innovators and creators pushing the boundaries of human potential in a post-AI-singularity world.

Apply here for founding citizenship: https://frontiertower.io/apply

Why should I become a citizen?

Be part of creating the first self-governed vertical village

Connect with the most creative people in the city

Get access to all floors, free event space & movement floor

Website: https://frontiertower.io/

Need more reading? Visit https://frontiertower.notion.site/`,
    lumaUrl: 'https://luma.com/vibe-coding-night-26-win-hackathons',
    lumaApiId: 'evt-LLo3QjmPBdeJBSC',
    lumaEventSlug: 'vibe-coding-night-26-win-hackathons'
  },

  // ── COMMUNITY MEETING ─────────────────────────────────────────────────────
  {
    name: 'Monthly All-Citizens Meeting',
    category: 'meeting',
    datetime: 'March 3, 6:00 PM – Floor 9 Event Space',
    host: 'Frontier Tower Core Team',
    description: 'Monthly state-of-the-tower update. Operations updates, new initiatives, community metrics, and open floor for any citizen concerns or ideas. Transparent and participatory by design.',
    blasts: [
      'Q1 community metrics shared: 340 active citizens, 85% renewal rate, 22 nationalities',
      'Three citizen-proposed initiatives approved: radio station, tool library, and seed library',
      'Governance voting pilot timeline confirmed — April 1 launch',
      'Open mic ended with 8 citizen ideas submitted on the spot'
    ],
    signedUp: '80', attended: '67',
    announcements: 'Monthly meeting is the first Monday of every month. Notes always published within 24 hours.'
  },

].map(ev => ({
  ...ev,
  id: nextId(),
  processed: false,
  source: 'luma',
  addedAt: new Date().toISOString()
}));

module.exports = events;
