// app/checkout/[id]/page.js
"use client";
import { Checkout } from "@moneydevkit/nextjs";
import { use } from "react";

export default function CheckoutPage({ params }) {
  console.log("page checkout id!!!!")
  const { id } = use(params);
  return <Checkout id={id} />;
}
