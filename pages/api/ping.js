export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    reachedFeedApi: true,
    route: "/api/ping",
    timestamp: new Date().toISOString()
  });
}
