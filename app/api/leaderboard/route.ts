import { NextResponse } from 'next/server';
import { getLeaderboard } from '../state';

export async function GET() {
  const entries = getLeaderboard();
  return NextResponse.json({ entries });
}
