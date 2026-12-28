"use strict";
// Run: node --test tests/validation.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { isValidUSorCanadaPhone, isValidEmail, isValidUSZip, isValidCanadaZip } = require("../script.js");

test("accepts common US/Canada phone formats", () => {
  for (const p of ["+1 555-555-1234", "(555) 555-1234", "5555551234", "+1 (555) 555-1234"])
    assert.equal(isValidUSorCanadaPhone(p), true, p);
});

test("rejects short or non-numeric phone numbers", () => {
  for (const p of ["555-1234", "call me", "", "+44 20 7946 0958"])
    assert.equal(isValidUSorCanadaPhone(p), false, p);
});

test("validates email shape", () => {
  assert.equal(isValidEmail("parent@example.com"), true);
  assert.equal(isValidEmail("parent@example"), false);
  assert.equal(isValidEmail("parent example.com"), false);
});

test("validates US ZIP and Canadian postal codes separately", () => {
  assert.equal(isValidUSZip("90210"), true);
  assert.equal(isValidUSZip("90210-1234"), true);
  assert.equal(isValidUSZip("9021"), false);
  assert.equal(isValidCanadaZip("A1A 1A1"), true);
  assert.equal(isValidCanadaZip("a1a1a1"), true);
  assert.equal(isValidCanadaZip("90210"), false);
});
