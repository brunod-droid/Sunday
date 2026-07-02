export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", padding: 40 }}>
      <h1>Action Board Feed API</h1>
      <p>This is a read-only JSON feed for reminder agents.</p>
      <p>Use: <code>/api/action-board-feed?token=YOUR_TOKEN</code></p>
    </main>
  );
}
