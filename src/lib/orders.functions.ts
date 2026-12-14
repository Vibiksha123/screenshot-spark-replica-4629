import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { cartLines, cartTotal, type Cart } from "./cart";
import { formatRupees } from "./products";

const orderSchema = z.object({
  name: z.string().trim().min(1).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s-]{7,18}$/),
  address: z.string().trim().max(300),
  wantedDate: z.string().trim().max(40),
  notes: z.string().trim().max(500),
  // Hidden field a person leaves empty.
  trap: z.string().max(200),
  items: z
    .array(z.object({ id: z.string().max(60), qty: z.number().int().min(1).max(50) }))
    .min(1)
    .max(50),
});

export const placeOrder = createServerFn({ method: "POST" })
  .inputValidator((d) => orderSchema.parse(d))
  .handler(async ({ data }) => {
    // Prices come from the catalogue, never from the browser.
    const cart: Cart = {};
    for (const item of data.items) cart[item.id] = item.qty;
    const lines = cartLines(cart);
    if (lines.length === 0) return { ok: false as const };
    const total = cartTotal(lines);

    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("orders").insert({
      id,
      customer_name: data.name,
      phone: data.phone,
      address: data.address,
      wanted_date: data.wantedDate,
      notes: data.notes,
      items: lines.map((l) => ({
        id: l.product.id,
        name: l.product.name,
        qty: l.qty,
        price: l.product.price,
      })),
      total_rupees: total,
    });
    if (error) {
      console.error("order insert failed", error.message);
      return { ok: false as const };
    }
    if (data.trap) return { ok: true as const, total }; // a bot: stored, not emailed

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const text = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.address && `Address: ${data.address}`,
      data.wantedDate && `Date needed: ${data.wantedDate}`,
      data.notes && `Notes: ${data.notes}`,
      "",
      ...lines.map((l) => `${l.qty} x ${l.product.name} - ${formatRupees(l.lineTotal)}`),
      `Total: ${formatRupees(total)}`,
    ]
      .filter((row): row is string => typeof row === "string")
      .join("\n");
    await notifyOwner(
      { subject: "New ABI BAKES order", text },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `order-${id}` },
    );
    return { ok: true as const, total };
  });
