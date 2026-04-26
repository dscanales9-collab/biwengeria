import { NextRequest, NextResponse } from 'next/server';
import { scrapeInjuryNews, consolidateFlags } from '@/lib/scraper';
import { askClaude } from '@/lib/claude';

export async function POST(req: NextRequest) {
  try {
    const { players } = await req.json();
    const playerNames: string[] = players.map((p: any) => p.name);

    // 1. Scrape noticias
    const news = await scrapeInjuryNews(playerNames);
    const rawFlags = consolidateFlags(news);

    // 2. Si hay noticias, pedir a Claude que las interprete con más contexto
    let aiFlags: Record<string,string> = { ...rawFlags };
    
    if (news.length > 0) {
      const newsText = news.slice(0, 10).map(n => `[${n.source}] ${n.title}: ${n.summary}`).join('\n');
      const prompt = `Analiza estas noticias de LaLiga y determina el flag correcto para cada jugador de la lista.

JUGADORES A ANALIZAR:
${playerNames.join(', ')}

NOTICIAS RECIENTES:
${newsText}

REGLAS:
- "injured": lesionado confirmado, sancionado, o descartado oficialmente
- "doubtful": duda, molestia, sobrecarga, pendiente de evolución
- "fit": vuelve de lesión, recuperado, entrenó con el grupo
- "boost": en racha, goleador reciente, MVP última jornada, convocado tras ausencias
- Solo incluye jugadores con información clara en las noticias

Responde SOLO con JSON (sin markdown):
{"NombreJugador":"flag","OtroJugador":"flag"}`;

      try {
        const text = await askClaude(prompt);
        const parsed = JSON.parse(text.replace(/```json|```/g,'').trim());
        // Merge: IA tiene prioridad sobre scraping básico
        aiFlags = { ...rawFlags, ...parsed };
      } catch { /* si falla la IA, usamos el scraping básico */ }
    }

    return NextResponse.json({
      flags: aiFlags,
      news: news.slice(0, 15),
      scrapedAt: new Date().toISOString(),
      sources: [...new Set(news.map(n => n.source))],
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}