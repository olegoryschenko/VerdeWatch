// Cloudflare Pages: приймає замовлення і надсилає його в Telegram
export async function onRequestPost({ request, env }) {
  const d = await request.json().catch(() => null);
  const order = typeof d?.order === "string" ? d.order.trim() : "";
  if (!order || order.length > 4000 || d.website) return Response.json({ ok: false }, { status: 400 });
  const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.CHAT_ID, text: "Нове замовлення\n\n" + order }),
  });
  return Response.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
