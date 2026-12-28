// Shown instantly while an admin page loads its data, so the screen is never blank.
export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <span className="skel" style={{ width: 220, height: 32, marginBottom: 20 }} />
      <span className="skel" style={{ width: "100%", height: 44, marginBottom: 12 }} />
      {Array.from({ length: 6 }, (_, i) => (
        <span key={i} className="skel" style={{ width: "100%", height: 38, marginBottom: 8, opacity: 1 - i * 0.12 }} />
      ))}
    </div>
  );
}
