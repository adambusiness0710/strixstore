// Cloudflare Worker. Secrets: BOT_TOKEN, CHAT_ID, SITE (e.g. https://yourname.github.io)
const PRODUCTS = {
  set: ["Ensemble jogger + hoodie", 4500],
  hoodie: ["Cropped hoodie", 2950],
  jogger: ["Super baggy jogger", 2300]
};

export default {
  async fetch(req, env) {
    const headers = { "Access-Control-Allow-Origin": env.SITE };
    const reply = (text, status) => new Response(text, { status, headers });
    if (req.method !== "POST" || req.headers.get("Origin") !== env.SITE) return reply("no", 403);

    let o;
    try { o = await req.json(); } catch { return reply("bad", 400); }
    const p = PRODUCTS[o?.product];
    const qty = Number(o?.qty);
    const fields = ["color", "size", "fullname", "phone", "wilaya", "address"];
    if (o?.website || !p || !Number.isInteger(qty) || qty < 1 || qty > 10 ||
        !fields.every(f => typeof o[f] === "string" && o[f].trim() && o[f].length <= 200) ||
        !/^0[567]\d{8}$/.test(o.phone)) return reply("bad", 400);

    const text = [
      "🛒 طلب جديد",
      `المنتج: ${p[0]}`,
      `اللون: ${o.color} | المقاس: ${o.size} | الكمية: ${qty}`,
      `المجموع: ${p[1] * qty} دج (بدون التوصيل)`,
      `الاسم: ${o.fullname}`,
      `الهاتف: ${o.phone}`,
      `الولاية: ${o.wilaya}`,
      `العنوان: ${o.address}`
    ].join("\n");

    const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text })
    });
    return res.ok ? reply("ok", 200) : reply("telegram error", 502);
  }
};
