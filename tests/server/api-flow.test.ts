import { describe, it, expect } from "vitest";
import { POST as login } from "@/app/api/auth/login/route";
import { POST as createRequest } from "@/app/api/quote-requests/route";
import { POST as convert } from "@/app/api/quote-requests/[id]/convert/route";
import { POST as price } from "@/app/api/quotes/[id]/price/route";
import { POST as send } from "@/app/api/quotes/[id]/send/route";
import { POST as approve } from "@/app/api/quotes/[id]/approve/route";
import { POST as advance } from "@/app/api/orders/[id]/advance/route";
import { GET as portalOrders } from "@/app/api/portal/orders/route";
import { GET as overview } from "@/app/api/admin/overview/route";

const ctx = <P extends object>(p: P) => ({ params: Promise.resolve(p) });
const json = (url: string, body: unknown, token?: string) =>
  new Request(`http://t${url}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  });
const authed = (url: string, token: string) =>
  new Request(`http://t${url}`, { headers: { Authorization: `Bearer ${token}` } });

async function signIn(email: string) {
  const res = await login(json("/api/auth/login", { email }), ctx({}));
  return (await res.json()).data as { token: string };
}

describe("brief → quote → order flow (route handlers)", () => {
  it("runs end to end with auth and ownership enforced", async () => {
    // 1. Public quote request
    const form = new FormData();
    Object.entries({
      whatAreWeMaking: "Print", organization: "Acme", contactPerson: "Jo", email: "jo@acme.test",
      projectName: "Posters", description: "A2 posters", deadline: "2026-12-01",
    }).forEach(([k, v]) => form.set(k, v));
    const created = await createRequest(new Request("http://t/api/quote-requests", { method: "POST", body: form }), ctx({}));
    expect(created.status).toBe(201);
    const qr = (await created.json()).data;
    expect(qr.requestNumber).toMatch(/^REQ-\d{4}-\d{4}$/);

    // 2. Staff converts + prices + sends
    const staff = await signIn("admin@attlab.studio");
    const quote = (await (await convert(authed(`/x`, staff.token), ctx({ id: qr.id }))).json()).data;
    expect(quote.status).toBe("DRAFT");

    const priced = await price(
      json("/x", { lines: [{ productId: "prod-poster-a2", quantity: 10 }], deliveryZoneId: "zone-nairobi" }, staff.token),
      ctx({ id: quote.id })
    );
    expect(priced.status).toBe(200);
    const pricedQuote = (await priced.json()).data;
    expect(pricedQuote.status).toBe("QUOTED");
    expect(pricedQuote.quoteNumber).toMatch(/^QUO-/);

    // pricing twice is a conflict
    const again = await price(json("/x", { lines: [{ productId: "prod-poster-a2", quantity: 1 }] }, staff.token), ctx({ id: quote.id }));
    expect(again.status).toBe(409);

    expect((await send(authed("/x", staff.token), ctx({ id: quote.id }))).status).toBe(200);

    // 3. Another client cannot approve it; the owner can
    const other = await signIn("sample@email.com");
    const denied = await approve(json("/x", {}, other.token), ctx({ id: quote.id }));
    expect(denied.status).toBe(403);

    const owner = await signIn("jo@acme.test");
    const approved = await approve(json("/x", {}, owner.token), ctx({ id: quote.id }));
    expect(approved.status).toBe(200);
    const order = (await approved.json()).data;
    expect(order.status).toBe("ORDER_RECEIVED");

    // clients can't use staff endpoints; staff can advance
    expect((await overview(authed("/x", owner.token), ctx({}))).status).toBe(403);
    expect((await advance(json("/x", { status: "IN_PRODUCTION" }, staff.token), ctx({ id: order.id }))).status).toBe(409);
    expect((await advance(json("/x", { status: "CONFIRMED" }, staff.token), ctx({ id: order.id }))).status).toBe(200);

    const mine = (await (await portalOrders(authed("/x", owner.token), ctx({}))).json()).data;
    expect(mine).toHaveLength(1);
    expect(mine[0].status).toBe("CONFIRMED");
  });

  it("returns 401 without a token and 422 for invalid requests", async () => {
    expect((await portalOrders(new Request("http://t/x"), ctx({}))).status).toBe(401);

    const form = new FormData();
    form.set("email", "not-an-email");
    const res = await createRequest(new Request("http://t/x", { method: "POST", body: form }), ctx({}));
    expect(res.status).toBe(422);
    expect((await res.json()).error.fields.length).toBeGreaterThan(0);
  });
});
