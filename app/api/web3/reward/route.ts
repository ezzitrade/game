import { NextResponse } from 'next/server';
import nacl from 'tweetnacl';
import { PublicKey } from '@solana/web3.js';
import { addScore } from '../state';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const wallet = body?.wallet as string | undefined;
  const message = body?.message as string | undefined;
  const signature = body?.signature as string | undefined;
  const score = body?.score as number | undefined;

  if (!wallet || !message || !signature || typeof score !== 'number') {
    return NextResponse.json(
      { error: 'wallet, message, signature, score required' },
      { status: 400 }
    );
  }

  try {
    const pubkey = new PublicKey(wallet);
    const msgBytes = Buffer.from(message, 'utf8');
    const sigBytes = Buffer.from(signature, 'base64');

    const ok = nacl.sign.detached.verify(msgBytes, sigBytes, pubkey.toBytes());
    if (!ok) {
      return NextResponse.json({ error: 'invalid signature' }, { status: 400 });
    }

    const rewardAmount = Math.min(score, 200);
    addScore(wallet, score);

    return NextResponse.json({ ok: true, rewardAmount });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'internal_error' }, { status: 500 });
  }
}
