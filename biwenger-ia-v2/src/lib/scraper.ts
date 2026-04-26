// lib/scraper.ts
// Scraper de noticias de lesiones y alineaciones de medios españoles

export interface NewsItem {
  source: string;
  title: string;
  url: string;
  players: string[];      // jugadores mencionados
  flags: Record<string, 'injured'|'doubtful'|'fit'|'boost'>;  // nombre -> flag detectado
  summary: string;
  fetchedAt: string;
}

// RSS feeds públicos de medios deportivos españoles
const RSS_FEEDS = [
  { name: 'Relevo', url: 'https://relevo.es/rss/futbol.xml' },
  { name: 'AS', url: 'https://as.com/rss/tags/fantasy_futbol.xml' },
  { name: 'Marca', url: 'https://www.marca.com/rss/futbol.xml' },
  { name: 'Sport', url: 'https://www.sport.es/es/rss/futbol/rss.xml' },
];

// Keywords para detectar tipo de noticia
const INJURY_KEYWORDS = ['lesionado','lesión','baja','sancionado','sanción','descartado','no podrá','se pierde','out','ausencia'];
const DOUBT_KEYWORDS = ['duda','dudoso','en el aire','podría','pendiente','molestia','sobrecarga'];
const FIT_KEYWORDS = ['vuelve','regresa','disponible','entrenó con el grupo','recuperado','apto'];
const BOOST_KEYWORDS = ['en forma','racha','goleador','hat-trick','asistencia','destacado','MVP','figura','convocado'];

function detectFlags(text: string, playerNames: string[]): Record<string, 'injured'|'doubtful'|'fit'|'boost'> {
  const lower = text.toLowerCase();
  const flags: Record<string, 'injured'|'doubtful'|'fit'|'boost'> = {};
  
  for (const name of playerNames) {
    const nameLower = name.toLowerCase();
    const lastName = nameLower.split(' ').pop() || nameLower;
    
    // Buscar el nombre o apellido en el texto
    const idx = lower.indexOf(lastName);
    if (idx === -1) continue;
    
    // Contexto de 150 chars alrededor del nombre
    const context = lower.substring(Math.max(0, idx-80), Math.min(lower.length, idx+150));
    
    if (INJURY_KEYWORDS.some(k => context.includes(k))) {
      flags[name] = 'injured';
    } else if (DOUBT_KEYWORDS.some(k => context.includes(k))) {
      flags[name] = 'doubtful';
    } else if (FIT_KEYWORDS.some(k => context.includes(k))) {
      flags[name] = 'fit';
    } else if (BOOST_KEYWORDS.some(k => context.includes(k))) {
      flags[name] = 'boost';
    }
  }
  
  return flags;
}

async function fetchRSS(feedUrl: string): Promise<{title:string; description:string; link:string}[]> {
  try {
    const res = await fetch(feedUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BiwengerIA/1.0)' },
      next: { revalidate: 1800 } // cache 30 min
    });
    if (!res.ok) return [];
    const xml = await res.text();
    
    // Parse RSS items
    const items: {title:string; description:string; link:string}[] = [];
    const itemRegex = /<item[^>]*>([\s\S]*?)<\/item>/gi;
    let match;
    
    while ((match = itemRegex.exec(xml)) !== null) {
      const item = match[1];
      const title = (/<title[^>]*><!\[CDATA\[(.*?)\]\]><\/title>/i.exec(item) || /<title[^>]*>(.*?)<\/title>/i.exec(item))?.[1] || '';
      const desc = (/<description[^>]*><!\[CDATA\[(.*?)\]\]><\/description>/i.exec(item) || /<description[^>]*>(.*?)<\/description>/i.exec(item))?.[1] || '';
      const link = (/<link[^>]*>(.*?)<\/link>/i.exec(item))?.[1] || '';
      
      if (title) items.push({
        title: title.replace(/<[^>]+>/g, '').trim(),
        description: desc.replace(/<[^>]+>/g, '').trim().substring(0, 300),
        link: link.trim(),
      });
    }
    
    return items.slice(0, 15); // max 15 por feed
  } catch {
    return [];
  }
}

export async function scrapeInjuryNews(playerNames: string[]): Promise<NewsItem[]> {
  const results: NewsItem[] = [];
  const fantasyKeywords = ['lesion', 'baja', 'sancion', 'vuelve', 'regresa', 'disponible', 'duda', 'titular', 'convocado', 'fantasy', 'biwenger'];
  
  for (const feed of RSS_FEEDS) {
    try {
      const items = await fetchRSS(feed.url);
      
      for (const item of items) {
        const fullText = `${item.title} ${item.description}`.toLowerCase();
        
        // Filtrar solo noticias relevantes (lesiones/alineaciones/fantasy)
        const isRelevant = fantasyKeywords.some(k => fullText.includes(k)) ||
          playerNames.some(p => fullText.includes(p.toLowerCase().split(' ').pop() || ''));
        
        if (!isRelevant) continue;
        
        const flags = detectFlags(fullText, playerNames);
        const mentionedPlayers = playerNames.filter(p => {
          const last = p.toLowerCase().split(' ').pop() || '';
          return fullText.includes(last) && last.length > 3;
        });
        
        if (mentionedPlayers.length > 0 || Object.keys(flags).length > 0) {
          results.push({
            source: feed.name,
            title: item.title,
            url: item.link,
            players: mentionedPlayers,
            flags,
            summary: item.description,
            fetchedAt: new Date().toISOString(),
          });
        }
      }
    } catch { continue; }
  }
  
  // Deduplicar por título similar
  const seen = new Set<string>();
  return results.filter(r => {
    const key = r.title.substring(0, 40);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// Consolidar todos los flags de múltiples noticias en un dict limpio
export function consolidateFlags(news: NewsItem[]): Record<string, string> {
  const allFlags: Record<string, string[]> = {};
  
  for (const item of news) {
    for (const [player, flag] of Object.entries(item.flags)) {
      if (!allFlags[player]) allFlags[player] = [];
      allFlags[player].push(flag);
    }
  }
  
  // Prioridad: injured > doubtful > fit > boost
  const priority = { injured:4, doubtful:3, fit:2, boost:1 };
  const final: Record<string, string> = {};
  
  for (const [player, flags] of Object.entries(allFlags)) {
    const sorted = flags.sort((a,b) => (priority[b as keyof typeof priority]||0) - (priority[a as keyof typeof priority]||0));
    final[player] = sorted[0];
  }
  
  return final;
}