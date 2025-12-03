'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

type Entry = { wallet: string; score: number };

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<Entry[]>([]);

  useEffect(() => {
    axios.get('/api/leaderboard').then((res) => setEntries(res.data.entries || []));
  }, []);

  return (
    <div className="card-glass">
      <div className="badge">Season Leaderboard</div>
      <h1 style={{ marginTop: '.6rem', marginBottom: '1rem' }}>Top Survivors</h1>
      {entries.length === 0 ? (
        <p style={{ fontSize: '.85rem', color: '#94a3b8' }}>No runs recorded yet.</p>
      ) : (
        <table style={{ width: '100%', fontSize: '.8rem', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(148,163,184,.3)' }}>
              <th style={{ textAlign: 'left', padding: '.35rem 0' }}>#</th>
              <th style={{ textAlign: 'left', padding: '.35rem 0' }}>Wallet</th>
              <th style={{ textAlign: 'left', padding: '.35rem 0' }}>Score</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e, i) => (
              <tr key={e.wallet} style={{ borderBottom: '1px solid rgba(15,23,42,.8)' }}>
                <td style={{ padding: '.3rem 0' }}>{i + 1}</td>
                <td
                  style={{
                    padding: '.3rem 0',
                    fontSize: '.7rem',
                    maxWidth: '12rem',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {e.wallet}
                </td>
                <td style={{ padding: '.3rem 0' }}>{e.score}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
