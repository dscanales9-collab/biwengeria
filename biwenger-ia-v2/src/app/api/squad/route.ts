import { NextRequest, NextResponse } from 'next/server';
import { fetchSquad } from '@/lib/biwenger';

export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();
    if (!token) return NextResponse.json({ error: 'Token requerido' }, { status: 400 });
    const data = await fetchSquad(token);
    return NextResponse.json(data);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error conectando con Biwenger' }, { status: 500 });
  }
}