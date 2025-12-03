'use client';

import dynamic from 'next/dynamic';
import { EzziWalletProvider } from '../providers/EzziWalletProvider';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

const GameRoot = dynamic(() => import('./GameRoot').then((m) => m.GameRoot), { ssr: false });

export default function PlayPage() {
  return (
    <EzziWalletProvider>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem', marginBottom: '.25rem' }}>Play – EZZI Web Arena</h1>
          <p style={{ fontSize: '.85rem', color: '#94a3b8' }}>
            Survive as long as possible. Your score can be converted to Web3 rewards.
          </p>
        </div>
        <WalletMultiButton />
      </div>
      <GameRoot />
    </EzziWalletProvider>
  );
}
