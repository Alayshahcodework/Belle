import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DEMO_CARD, DEMO_PASSWORD, DEMO_STAFF } from '../shared/demo.js';

// The sign-in screens tell visitors to use these values. If the roster or the
// built-in accounts change underneath them, these tests fail before a visitor
// is told to type something that does not work.

async function fresh() {
  process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'belle-demo-'));
  delete process.env.STAFF_PASSWORD;
  const tag = `?t=${Date.now()}-${Math.random()}`;
  const auth = await import(`../server/auth.js${tag}`);
  const patients = await import(`../server/patients.js${tag}`);
  return { auth, patients };
}

test('the example card on the launcher resolves to the patient it names', async () => {
  const { patients } = await fresh();
  const patient = patients.patientByCard(DEMO_CARD.cardId);
  assert.ok(patient, `${DEMO_CARD.cardId} should be in the roster`);
  assert.equal(patient.name, DEMO_CARD.name);
  assert.equal(patient.room, DEMO_CARD.room);
});

test('the example card is a patient whose requests route the obvious way', async () => {
  const { patients } = await fresh();
  const patient = patients.patientByCard(DEMO_CARD.cardId);
  assert.equal(patient.npo, false);
  assert.equal(patient.dysphagia, false);
  assert.equal(patient.fluidRestricted, false);
  assert.equal(patient.language, 'English');
});

test('every example staff login signs in with the shown password', async () => {
  const { auth } = await fresh();
  for (const { username } of DEMO_STAFF) {
    assert.ok(auth.login(username, DEMO_PASSWORD), `${username} / ${DEMO_PASSWORD} should sign in`);
  }
});

test("the first example login is the example patient's nurse", async () => {
  const { auth, patients } = await fresh();
  const session = auth.login(DEMO_STAFF[0].username, DEMO_PASSWORD);
  const patient = patients.patientByCard(DEMO_CARD.cardId);
  assert.equal(session.chartName, patient.assignedNurse);
});
