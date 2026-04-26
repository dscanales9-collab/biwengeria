import { NextRequest, NextResponse } from 'next/server';
import { analyzeSquad } from '@/lib/claude';

export async function POST(req: NextRequest) {
  try {
    const { squad, context } = await req.json();
    if (!squad?.length) return NextResponse.json({ error: 'Plantilla vacía' }, { status: 400 });
    const result = await analyzeSquad(squad, context || {});
    return NextResponse.json(result);
  } catch (e: any) {
    return NextResponse.json({ error: e.message || 'Error en análisis IA' }, { status: 500 });
  }
}