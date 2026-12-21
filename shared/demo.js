// Example credentials shown on the patient and staff sign-in screens, so someone
// trying Belle out can get past them without a physical NFC card or an account.
//
// Both point at data that ships in the repo (the CSV roster and the built-in
// accounts in server/auth.js), so they work on a fresh deploy with an empty
// disk. test/demo.test.js fails if either stops resolving.
//
// The card is a regular-diet, English-speaking, low-fall-risk patient on
// purpose: a food request goes to Food Services the obvious way rather than
// diverting to a nurse, which a first-time visitor would read as a bug.

export const DEMO_CARD = {
  cardId: 'CARD-0308A4',
  name: 'Ruth Singh',
  room: '408B',
};

// Matches the default in server/auth.js. If STAFF_PASSWORD is set on the host,
// this hint is wrong and the example logins will not work.
export const DEMO_PASSWORD = 'belle';

export const DEMO_STAFF = [
  { username: 's.mathew', note: "Ruth Singh's nurse. Her requests land under My patients." },
  { username: 'charge', note: 'Charge nurse. Can also add patients and staff.' },
  { username: 'hk', note: 'Housekeeping. Sees cleaning and linen requests.' },
];
