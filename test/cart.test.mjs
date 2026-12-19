import { test } from "node:test";
import assert from "node:assert/strict";
import { cartSummary, cartTotal, formatPrice } from "../lib/cart.mjs";

test("sums items in stock", () => {
  assert.equal(cartTotal([{ id: "p-102", qty: 2 }, { id: "p-104", qty: 1 }]), 1900 * 2 + 3200);
});

test("caps quantity at the stock level and skips out-of-stock items", () => {
  assert.equal(cartTotal([{ id: "p-100", qty: 9 }, { id: "p-101", qty: 1 }]), 24900 * 4);
});

test("applies coupons", () => {
  assert.equal(cartTotal([{ id: "p-104", qty: 10 }], "WELCOME10"), 28800);
  assert.equal(cartTotal([{ id: "p-104", qty: 10 }], "BARISTA20"), 25600);
  assert.equal(cartTotal([{ id: "p-104", qty: 10 }], "NOPE"), 32000);
});

test("ignores unknown products and non-positive quantities", () => {
  assert.equal(cartTotal([{ id: "nope", qty: 1 }, { id: "p-102", qty: 0 }]), 0);
});

test("groups repeated lines in the summary", () => {
  const summary = cartSummary([{ id: "p-103", qty: 1 }, { id: "p-103", qty: 2 }]);
  assert.deepEqual(summary.lines, [{ id: "p-103", name: "Tamper", qty: 3 }]);
  assert.equal(summary.totalCents, 2900 * 3);
});

test("formats prices", () => {
  assert.equal(formatPrice(24900), "$249.00");
});
