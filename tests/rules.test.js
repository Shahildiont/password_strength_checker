const test = require("node:test");
const assert = require("node:assert/strict");
const { checkPasswordStrength, getRuleResults, SPECIAL_CHARACTERS } = require("../rules.js");

test("short password is weak", () => {
  assert.equal(
    checkPasswordStrength("abc").message,
    "Weak : Password is too short (min 8 characters)."
  );
});

test("missing lowercase letter is weak", () => {
  assert.equal(checkPasswordStrength("ABCDEFG1!").message, "Weak : Missing lowercase letter.");
});

test("missing uppercase letter is weak", () => {
  assert.equal(checkPasswordStrength("abcdefg1!").message, "Weak : Missing uppercase letter.");
});

test("missing number is weak", () => {
  assert.equal(checkPasswordStrength("Abcdefgh!").message, "Weak : Missing number.");
});

test("missing special character is weak", () => {
  assert.equal(checkPasswordStrength("Abcdefg1").message, "Weak : Missing special character.");
});

test("password with all requirements is strong", () => {
  const outcome = checkPasswordStrength("Abcdefg1!");
  assert.equal(outcome.message, "Strong : Password meets requirements.");
  assert.equal(outcome.strong, true);
});

test("length counts spaces too", () => {
  assert.equal(checkPasswordStrength("Ab1!    ").message, "Strong : Password meets requirements.");
});

test("each special character passes the special rule", () => {
  for (const ch of SPECIAL_CHARACTERS) {
    const outcome = checkPasswordStrength("Abcdefg1" + ch);
    assert.equal(outcome.strong, true, "special character failed: " + ch);
  }
});

test("empty password passes no rules", () => {
  const results = getRuleResults("");
  assert.equal(results.length, 5);
  assert.ok(results.every((r) => r.ok === false));
});

test("strong password passes all rules", () => {
  const results = getRuleResults("Abcdefg1!");
  assert.ok(results.every((r) => r.ok === true));
});
