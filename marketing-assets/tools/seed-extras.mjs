// Run after seed-rich.cjs, which gives the base people their English names and emails.
const API = process.env.SHOT_API || 'http://localhost:3099/api';
if (!/^http:\/\/(localhost|127\.0\.0\.\d+):\d+\/api$/.test(API)) throw new Error('refusing: not a local screenshot API');

const tokens = {};
async function login(name) {
  if (tokens[name]) return tokens[name];
  const r = await fetch(`${API}/auth/login`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email: `${name}@teamtango.io`, password: 'password123' }),
  });
  const j = await r.json();
  if (!j.success) throw new Error(`login ${name}: ${JSON.stringify(j)}`);
  tokens[name] = j.data.token || j.data.accessToken;
  return tokens[name];
}
async function call(who, method, path, body) {
  const r = await fetch(`${API}${path}`, {
    method,
    headers: { 'content-type': 'application/json', authorization: `Bearer ${await login(who)}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await r.text();
  let j; try { j = JSON.parse(text); } catch { j = text; }
  if (!r.ok) console.error(`${who} ${method} ${path} -> ${r.status}`, text.slice(0, 300));
  return j;
}
const at = (date, hm) => new Date(`${date}T${hm}:00`).toISOString();
const ids = { adam: 1, ryan: 2, emma: 3, vince: 4, isabel: 5, tom: 6, megan: 7, amy: 8 };

// Events
await call('amy', 'POST', '/events', {
  title: 'Friday demo day', location: 'Main room + Meet',
  description: 'Each team shows one thing they shipped this sprint. Five minutes, no slides.',
  startAt: at('2026-10-23', '15:00'), endAt: at('2026-10-23', '16:30'),
  attendeeIds: [2, 3, 4, 5, 6, 7, 1],
});
await call('megan', 'POST', '/events', {
  title: 'Autumn team dinner', location: 'Origo, Old Town',
  description: 'Company dinner to close Q3. Plus-ones welcome.',
  startAt: at('2026-10-29', '19:00'), endAt: at('2026-10-29', '22:30'),
  attendeeIds: [1, 2, 3, 4, 5, 6, 8],
});
await call('isabel', 'POST', '/events', {
  title: 'Design crit: onboarding v2', location: 'Design corner',
  startAt: at('2026-10-20', '11:00'), endAt: at('2026-10-20', '12:00'),
  attendeeIds: [6, 3, 8],
});
const events = await call('amy', 'GET', '/events');
const evList = events?.data?.events || events?.data || [];
for (const ev of Array.isArray(evList) ? evList : []) {
  for (const who of ['ryan', 'emma', 'vince', 'tom', 'adam']) {
    await call(who, 'POST', `/events/${ev.id}/rsvp`, { status: who === 'vince' ? 'declined' : 'confirmed' });
  }
}

// Gift fund for Emma's anniversary (she can't see it)
const fund = await call('amy', 'POST', '/gift-funds', {
  recipientUserId: ids.emma, goalAmount: 300, currency: 'EUR',
  description: "Two years with us! Let's get Emma the espresso machine she keeps talking about.",
});
const fundId = fund?.data?.id || fund?.data?.giftFund?.id || fund?.data?.fund?.id;
for (const [who, amount, note] of [
  ['ryan', 40, 'Best mentor on the team'], ['vince', 30, null], ['isabel', 50, 'For the coffee runs'],
  ['tom', 25, null], ['megan', 40, 'Happy anniversary!'], ['adam', 50, null],
]) {
  if (fundId) await call(who, 'POST', `/gift-funds/${fundId}/contribute`, { amount, note });
}

// Time off
const req = async (who, type, startDate, endDate, reason) =>
  (await call(who, 'POST', '/timeoff', { type, startDate, endDate, reason }))?.data;
const toApprove = [
  await req('ryan', 'vacation', '2026-10-26', '2026-10-30', 'Hiking in the Peak District'),
  await req('isabel', 'vacation', '2026-11-02', '2026-11-06', 'Lisbon'),
  await req('vince', 'personal', '2026-10-19', '2026-10-19', 'Moving apartments'),
  await req('emma', 'sick', '2026-10-14', '2026-10-15', null),
];
await req('tom', 'vacation', '2026-11-16', '2026-11-20', 'Family visit');
await req('megan', 'vacation', '2026-12-21', '2026-12-31', 'Winter holidays');
for (const r of toApprove) {
  const id = r?.id || r?.request?.id || r?.timeOffRequest?.id;
  if (id) await call('amy', 'PUT', `/timeoff/${id}/review`, { status: 'approved', reviewNotes: 'Enjoy!' });
}

// Active pulse answers
const cur = await call('amy', 'GET', '/pulse/current');
console.log('pulse current:', JSON.stringify(cur).slice(0, 400));

console.log('done', { fundId });
