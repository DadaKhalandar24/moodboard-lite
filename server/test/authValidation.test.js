const test = require('node:test');
const assert = require('node:assert/strict');

const {
  validateSignupInput,
  isDuplicateAccountError,
} = require('../utils/authValidation');

test('normalizes username and email', () => {
  const result = validateSignupInput({
    username: '  DadaUser  ',
    email: '  DADA@EXAMPLE.COM ',
    password: 'secret123',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.data, {
    username: 'DadaUser',
    email: 'dada@example.com',
    password: 'secret123',
  });
});

test('rejects missing fields', () => {
  const result = validateSignupInput({});

  assert.equal(result.valid, false);
});

test('rejects non-string input fields', () => {
  const result = validateSignupInput({
    username: 123,
    email: 'dada@example.com',
    password: 'secret123',
  });

  assert.equal(result.valid, false);
});

test('rejects invalid email addresses', () => {
  const result = validateSignupInput({
    username: 'DadaUser',
    email: 'invalid-email',
    password: 'secret123',
  });

  assert.equal(result.valid, false);
  assert.match(result.message, /valid email/i);
});

test('rejects usernames shorter than three characters', () => {
  const result = validateSignupInput({
    username: 'ab',
    email: 'dada@example.com',
    password: 'secret123',
  });

  assert.equal(result.valid, false);
});

test('rejects usernames longer than thirty characters', () => {
  const result = validateSignupInput({
    username: 'a'.repeat(31),
    email: 'dada@example.com',
    password: 'secret123',
  });

  assert.equal(result.valid, false);
});

test('rejects passwords shorter than six characters', () => {
  const result = validateSignupInput({
    username: 'DadaUser',
    email: 'dada@example.com',
    password: '12345',
  });

  assert.equal(result.valid, false);
});

test('recognizes MongoDB duplicate-key errors', () => {
  assert.equal(
    isDuplicateAccountError({ code: 11000 }),
    true
  );

  assert.equal(
    isDuplicateAccountError({ code: 500 }),
    false
  );

  assert.equal(
    isDuplicateAccountError(null),
    false
  );
});
