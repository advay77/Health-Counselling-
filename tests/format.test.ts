import assert from "node:assert/strict";
import { test } from "node:test";
import { label, makeReference, phoneKey, rupees } from "../lib/format";

test("phoneKey keeps the last 10 digits so +91 and spaces do not create duplicate leads", () => {
  assert.equal(phoneKey("+91 98765 43210"), "9876543210");
  assert.equal(phoneKey("098765-43210"), "9876543210");
  assert.equal(phoneKey("9876543210"), "9876543210");
});

test("makeReference has the prefix, an IST date and a random part", () => {
  const ref = makeReference("CC");
  assert.match(ref, /^CC-\d{6}-[A-Z0-9]{5}$/);
  assert.notEqual(makeReference("CC"), makeReference("CC"));
});

test("rupees formats paise in Indian style", () => {
  assert.equal(rupees(69900), "₹699");
  assert.equal(rupees(1499900), "₹14,999");
});

test("label turns enum values into words", () => {
  assert.equal(label("pending_payment"), "Pending payment");
});
