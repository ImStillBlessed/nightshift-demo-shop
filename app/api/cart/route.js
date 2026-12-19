import { NextResponse } from "next/server";
import { cartSummary } from "../../../lib/cart.mjs";

export async function POST(request) {
  const body = await request.json();
  if (!Array.isArray(body.items)) {
    return NextResponse.json({ error: "items must be an array" }, { status: 400 });
  }
  return NextResponse.json(cartSummary(body.items, body.coupon));
}
