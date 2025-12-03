import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'EZZI Web Arena',
  description: 'Full web arena survivor built with Phaser & Next.js, Web3-ready.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="main-shell">
          <header className="navbar">
            <div className="nav-title">EZZI • WEB ARENA</div>
            <nav className="nav-links">
              <a href="/">Home</a>
              <a href="/play">Play</a>
              <a href="/leaderboard">Leaderboard</a>
            </nav>
          </header>
          <main className="page-container">{children}</main>
        </div>
      </body>
    </html>
  );
}
