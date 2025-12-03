import Link from 'next/link';

export default function HomePage() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,2.1fr) minmax(0,1.3fr)', gap: '2rem' }}>
      <section className="card-glass">
        <div className="badge">Web3 • Solana • Arena Survivor</div>
        <h1 style={{ fontSize: '2.5rem', marginTop: '1rem', marginBottom: '0.5rem' }}>
          Survive the <span style={{ color: '#22c55e' }}>EZZI Web Arena</span>
          <br />
          with nothing but your reflexes.
        </h1>
        <p style={{ color: '#cbd5f5', fontSize: '0.95rem', maxWidth: '32rem', lineHeight: 1.6 }}>
          Defeat endless waves, stack broken upgrades and climb a live leaderboard.
          100% browser-based — no Unity, no downloads. Built with Next.js, Phaser and ready
          for Solana Web3 integration.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.4rem' }}>
          <Link href="/play" className="btn-primary">
            Play in Browser
          </Link>
          <Link href="/leaderboard" className="btn-ghost">
            View Leaderboard
          </Link>
        </div>

        <div style={{ marginTop: '1.5rem', fontSize: '0.75rem', color: '#9ca3af' }}>
          Tip: Use WASD / arrows to move, mouse to aim, hold click to fire.
        </div>
      </section>

      <section
        style={{
          position: 'relative',
          borderRadius: '1.5rem',
          border: '1px solid rgba(148,163,184,.2)',
          background:
            'radial-gradient(circle at top, rgba(79,70,229,.45), transparent 60%), radial-gradient(circle at bottom, rgba(34,197,94,.28), transparent 55%)',
          padding: '1.5rem',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '0',
            opacity: 0.25,
            backgroundImage:
              'radial-gradient(circle at 0 0, #4f46e5 0, transparent 55%), radial-gradient(circle at 100% 100%, #22c55e 0, transparent 55%)',
          }}
        />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: '#e5e7eb',
              marginBottom: '0.75rem',
            }}
          >
            Arena Telemetry
          </div>
          <div
            style={{
              borderRadius: '1.25rem',
              border: '1px solid rgba(15,23,42,.75)',
              background: 'rgba(15,23,42,.8)',
              padding: '1rem',
              fontSize: '0.75rem',
              color: '#cbd5f5',
            }}
          >
            <p style={{ marginBottom: '0.5rem' }}>• Avg survival: 2m 34s</p>
            <p style={{ marginBottom: '0.5rem' }}>• Enemies slain this hour: 1,247</p>
            <p>• Highest recorded combo: 132x</p>
          </div>
        </div>
      </section>
    </div>
  );
}
