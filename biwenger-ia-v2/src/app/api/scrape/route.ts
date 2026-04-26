import { NextRequest, NextResponse } from 'next/server';
import { scrapeInjuryNews, consolidateFlags } from '@/lib/scraper';

export async function POST(req: NextRequest) {
  try {
    const { players } = await req.json();
    if (!players?.length) return NextResponse.json({ error: 'Lista de jugadores requerida' }, { status: 400 });

    const playerNames: string[] = players.map((p: any) => p.name || p);
    const news = await scrapeInjuryNews(playerNames);
    const flags = consolidateFlags(news);

    return NextResponse.json({
      news: news.slice(0, 20),
      flags,
      scrapedAt: new Date().toISOString(),
      sources: [...new Set(news.map(n => n.source))],
      totalFound: news.length,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}