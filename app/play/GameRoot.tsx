'use client';

import { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import { phaserConfig, GAME_WIDTH, GAME_HEIGHT } from './phaser/config';
import { useWallet } from '@solana/wallet-adapter-react';
import axios from 'axios';

export function GameRoot() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const gameRef = useRef<Phaser.Game | null>(null);
  const { publicKey, signMessage } = useWallet();
  const [score, setScore] = useState(0);
  const [rewardStatus, setRewardStatus] = useState<string>('');

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      ...phaserConfig,
      parent: containerRef.current,
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    game.events.on('run-finished', (finalScore: number) => {
      setScore(finalScore);
    });

    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  const claimReward = async () => {
    if (!publicKey) {
      setRewardStatus('Connect your wallet first.');
      return;
    }
    if (!signMessage) {
      setRewardStatus('Wallet does not support signMessage.');
      return;
    }

    try {
      const message = `EZZI_WEB_RUN:${score}:${Date.now()}`;
      const encoder = new TextEncoder();
      const signature = await signMessage(encoder.encode(message));
      const sigBase64 = Buffer.from(signature).toString('base64');

      const res = await axios.post('/api/web3/reward', {
        wallet: publicKey.toBase58(),
        message,
        signature: sigBase64,
        score,
      });

      setRewardStatus(`Reward: ${JSON.stringify(res.data)}`);
    } catch (e: any) {
      console.error(e);
      setRewardStatus('Error claiming reward.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,3.2fr) minmax(0,1.5fr)', gap: '1.5rem' }}>
      <div>
        <div
          ref={containerRef}
          style={{
            borderRadius: '1.25rem',
            overflow: 'hidden',
            border: '1px solid rgba(148,163,184,.3)',
            boxShadow: '0 24px 80px rgba(15,23,42,.9)',
            maxWidth: GAME_WIDTH,
            maxHeight: GAME_HEIGHT,
            marginBottom: '0.75rem',
          }}
        />
        <div style={{ fontSize: '.75rem', color: '#9ca3af' }}>
          Controls: WASD / arrows to move, mouse to aim, hold left click to fire.
        </div>
      </div>
      <aside className="card-glass" style={{ alignSelf: 'flex-start' }}>
        <div className="badge">Run Overview</div>
        <h2 style={{ marginTop: '0.6rem', marginBottom: '0.6rem' }}>Session stats</h2>
        <p style={{ fontSize: '0.85rem', color: '#cbd5f5', marginBottom: '1rem' }}>
          Your latest score is sent to the Web3-ready reward endpoint where it can be tied
          to real on-chain rewards on Solana.
        </p>

        <div
          style={{
            fontSize: '0.8rem',
            borderRadius: '0.75rem',
            padding: '0.75rem',
            background: 'rgba(15,23,42,.7)',
            border: '1px solid rgba(148,163,184,.3)',
            marginBottom: '1rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.3rem' }}>
            <span>Last score</span>
            <span>{score}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '.3rem' }}>
            <span>Wallet</span>
            <span
              style={{
                maxWidth: '11rem',
                textOverflow: 'ellipsis',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
              }}
            >
              {publicKey ? publicKey.toBase58() : 'Not connected'}
            </span>
          </div>
        </div>

        <button className="btn-primary" onClick={claimReward} disabled={!publicKey || score <= 0}>
          Claim Web3 Reward (mock)
        </button>

        {rewardStatus && (
          <div style={{ marginTop: '.6rem', fontSize: '.75rem', color: '#9ca3af' }}>
            {rewardStatus}
          </div>
        )}
      </aside>
    </div>
  );
}
