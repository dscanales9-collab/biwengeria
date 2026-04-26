import { NextRequest, NextResponse } from 'next/server';
import { generateNewsArticle } from '@/lib/claude';

const TOPICS = [
  "Los mejores fichajes para Biwenger esta jornada",
  "Jugadores más infravalorados de LaLiga en fantasy",
  "Cómo elegir capitán en Biwenger: guía completa",
  "Los porteros más rentables en fantasy LaLiga",
  "Jugadores del Barça imprescindibles en Biwenger",
  "Mejores defensas para poner en tu eleven de Biwenger",
  "Jugadores con partido doble: máxima rentabilidad",
  "Cómo gestionar el presupuesto en Biwenger",
];

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const topic = searchParams.get('topic') || TOPICS[Math.floor(Math.random()*TOPICS.length)];
    const article = await generateNewsArticle(topic);
    return NextResponse.json({ ...article, publishedAt: new Date().toISOString(), topic });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}