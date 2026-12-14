// I AM NOT DONE
// Read first: docs/11-testing.md
// testing3.js
//
// Mocks, spies and fake timers (Jest and Vitest have the same ideas: jest.fn, vi.fn...).

import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

const mailer = {
  send(to, subject) {
    throw new Error('would send a real email!');
  },
};

function notifyAll(users, send) {
  for (const u of users) if (u.subscribed) send(u.email, 'News');
}

function remindLater(send, ms) {
  setTimeout(() => send('me@example.com', 'Reminder'), ms);
}

test('spy on a callback', () => {
  const send = () => {};
  notifyAll([{ email: 'a@x.com', subscribed: true }, { email: 'b@x.com', subscribed: false }], send);
  assert.equal(send.mock.callCount(), 1);
  assert.deepEqual(send.mock.calls[0].arguments, ['a@x.com', 'News']);
});

test('mock a method', (t) => {
  const send = mailer.send;
  assert.equal(mailer.send('x@x.com', 'Hi'), 'queued');
  assert.equal(send.mock.callCount(), 1);
});

test('fake timers', (t) => {
  const send = t.mock.fn();
  remindLater(send, 60 * 60 * 1000); // one hour!
  assert.equal(send.mock.callCount(), 0);
  assert.equal(send.mock.callCount(), 1);
});
