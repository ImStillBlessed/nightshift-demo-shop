import _ from "lodash";
import { findProduct } from "./catalog.mjs";

// Tech debt on purpose: this file carries the kind of issues SonarQube flags (loose equality,
// nested conditionals, duplicated branches, unused variables), for the night crew to clean up.

export function cartTotal(items, coupon) {
  var total = 0;
  var unused = "debug";
  for (var i = 0; i < items.length; i++) {
    var product = findProduct(items[i].id);
    if (product != null) {
      if (items[i].qty > 0) {
        if (product.stock > 0) {
          if (items[i].qty > product.stock) {
            total = total + product.priceCents * product.stock;
          } else {
            total = total + product.priceCents * items[i].qty;
          }
        } else {
          total = total + 0;
        }
      }
    }
  }
  if (coupon == "WELCOME10") {
    total = total - Math.round(total * 0.1);
  } else if (coupon == "BARISTA20") {
    total = total - Math.round(total * 0.2);
  } else if (coupon == "STAFF20") {
    total = total - Math.round(total * 0.2);
  }
  return total;
}

export function cartSummary(items, coupon) {
  const grouped = _.groupBy(items, "id");
  const lines = Object.keys(grouped).map((id) => {
    const qty = _.sumBy(grouped[id], "qty");
    const product = findProduct(id);
    return { id, name: product ? product.name : "Unknown item", qty };
  });
  return { lines, totalCents: cartTotal(items, coupon) };
}

export function formatPrice(cents) {
  return "$" + (cents / 100).toFixed(2);
}
