// Vercel serverless function. Set MINDCASE_API_KEY in project env (never in code).
// Uses Mindcase Twitter/X Profiles API ($0.0005/profile per mindcase.co blog).
// NOTE: verify exact param names in console.mindcase.co schema after getting key;
// adjust `params` below if needed. Falls back gracefully (client uses demo score).
export default async function handler(req, res) {
  const handle = String(req.query.handle || "").replace(/^@/, "").replace(/[^A-Za-z0-9_]/g, "");
  const key = process.env.MINDCASE_API_KEY;
  if (!handle || !key) return res.status(200).json({ live: false });
  try {
    const r = await fetch("https://api.mindcase.co/v1/data/twitter/profiles/run?wait=true", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ params: { handles: [handle] } }),
    });
    if (!r.ok) return res.status(200).json({ live: false });
    const j = await r.json();
    const p = (j.data && j.data[0]) || {};
    const followers = Number(p.followers ?? p.followersCount ?? p.follower_count ?? 0);
    const following = Number(p.following ?? p.followingCount ?? p.following_count ?? 0);
    const verified = !!(p.verified ?? p.isVerified ?? p.is_blue_verified);
    // Aura from real signals: reach (log followers), ratio, verification.
    let score = 30 + Math.min(45, Math.log10(followers + 1) * 9);
    if (following > 0) score += Math.max(-8, Math.min(12, Math.log10((followers + 1) / following) * 6));
    if (verified) score += 8;
    score = Math.max(5, Math.min(99, Math.round(score)));
    const degen = Math.min(99, Math.round(20 + Math.log10(followers + 1) * 8));
    const reply = Math.max(5, Math.min(99, Math.round(90 - Math.log10(followers + 1) * 9)));
    res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
    return res.status(200).json({ live: true, score, degen, reply, main: score, followers });
  } catch {
    return res.status(200).json({ live: false });
  }
}
