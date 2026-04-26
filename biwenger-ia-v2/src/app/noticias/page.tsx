'use client';
import { useState, useEffect } from 'react';

const TOPICS = [
  "Los mejores fichajes para Biwenger esta jornada de LaLiga",
  "Jugadores más infravalorados del mercado de Biwenger",
  "Cómo elegir el capitán en Biwenger: guía definitiva",
  "Los porteros más rentables en fantasy LaLiga Sofascore",
  "Jugadores del Barça imprescindibles en Biwenger",
  "Mejores defensas para poner en tu once de Biwenger",
  "Jugadores con partido doble: maximiza puntos en Biwenger",
  "Cómo gestionar el presupuesto en Biwenger y ganar valor",
  "Errores más comunes en Biwenger y cómo evitarlos",
  "Análisis de la jornada: quién juega y quién descansa",
];

interface Article {
  title: string; slug: string; excerpt: string; body: string;
  tags: string[]; readTime: number; publishedAt: string; topic: string;
}

export default function Noticias() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Article|null>(null);
  const [generating, setGenerating] = useState(false);

  const generateArticle = async (topic?: string) => {
    setGenerating(true);
    try {
      const url = topic ? `/api/news?topic=${encodeURIComponent(topic)}` : '/api/news';
      const res = await fetch(url);
      const data: Article = await res.json();
      if (!res.ok) throw new Error((data as any).error);
      setArticles(prev => [data, ...prev]);
    } catch(e) { console.error(e); }
    finally { setGenerating(false); }
  };

  if(selected) return (
    <main style={{minHeight:'100vh',background:'#0a0f0a',color:'#f1f5f9'}}>
      <nav style={{padding:'16px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
        <a href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none',color:'#f1f5f9'}}>
          <div style={{width:32,height:32,background:'#16a34a',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:16}}>B</div>
          <span style={{fontWeight:700,fontSize:18}}>BiwengerIA</span>
        </a>
        <button onClick={()=>setSelected(null)} style={{background:'rgba(255,255,255,0.07)',color:'#f1f5f9',padding:'8px 16px',borderRadius:8,border:'1px solid rgba(255,255,255,0.1)',cursor:'pointer',fontSize:13}}>← Volver</button>
      </nav>
      <article style={{maxWidth:720,margin:'0 auto',padding:'40px 20px'}}>
        <div style={{display:'flex',gap:8,marginBottom:16,flexWrap:'wrap'}}>
          {selected.tags?.map((t:string,i:number) => (
            <span key={i} style={{fontSize:11,padding:'3px 10px',borderRadius:20,background:'rgba(34,197,94,0.1)',color:'#4ade80',border:'1px solid rgba(34,197,94,0.2)'}}>{t}</span>
          ))}
        </div>
        <h1 style={{fontSize:32,fontWeight:800,lineHeight:1.2,marginBottom:16}}>{selected.title}</h1>
        <p style={{color:'#6b7280',fontSize:13,marginBottom:40}}>{new Date(selected.publishedAt).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})} · {selected.readTime || 3} min de lectura</p>
        <div style={{lineHeight:1.8,fontSize:16,color:'#d1d5db'}} dangerouslySetInnerHTML={{__html: selected.body}}/>
        <div style={{marginTop:48,padding:'24px',background:'rgba(34,197,94,0.07)',border:'1px solid rgba(34,197,94,0.2)',borderRadius:12,textAlign:'center'}}>
          <p style={{fontWeight:700,marginBottom:12}}>¿Quieres el mejor once para esta jornada?</p>
          <a href="/analyzer" style={{background:'#16a34a',color:'white',padding:'10px 24px',borderRadius:8,fontWeight:700,textDecoration:'none',display:'inline-block'}}>Analizar mi plantilla →</a>
        </div>
      </article>
    </main>
  );

  return (
    <main style={{minHeight:'100vh',background:'#0a0f0a',color:'#f1f5f9'}}>
      <nav style={{padding:'16px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
        <a href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none',color:'#f1f5f9'}}>
          <div style={{width:32,height:32,background:'#16a34a',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:16}}>B</div>
          <span style={{fontWeight:700,fontSize:18}}>BiwengerIA</span>
        </a>
        <div style={{display:'flex',gap:12}}>
          <a href="/analyzer" style={{color:'#9ca3af',textDecoration:'none',fontSize:14}}>Analizador</a>
          <span style={{color:'#22c55e',fontSize:14,fontWeight:600}}>Noticias</span>
        </div>
      </nav>

      <div style={{maxWidth:900,margin:'0 auto',padding:'40px 20px'}}>
        <div style={{display:'flex',alignItems:'flex-end',justifyContent:'space-between',marginBottom:32,flexWrap:'wrap',gap:16}}>
          <div>
            <h1 style={{fontSize:32,fontWeight:800,marginBottom:8}}>Noticias Fantasy</h1>
            <p style={{color:'#9ca3af',fontSize:15}}>Artículos sobre Biwenger y LaLiga generados con IA</p>
          </div>
          <button onClick={()=>generateArticle()} disabled={generating} style={{background:'#16a34a',color:'white',padding:'10px 20px',borderRadius:8,fontWeight:700,border:'none',cursor:'pointer',opacity:generating?0.6:1}}>
            {generating ? '⚙️ Generando...' : '+ Generar artículo'}
          </button>
        </div>

        {/* Topic pills */}
        <div style={{display:'flex',gap:8,flexWrap:'wrap',marginBottom:32}}>
          {TOPICS.slice(0,6).map((t,i) => (
            <button key={i} onClick={()=>generateArticle(t)} disabled={generating} style={{fontSize:12,padding:'6px 12px',borderRadius:20,background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.1)',color:'#d1d5db',cursor:'pointer'}}>
              {t.length>35?t.substring(0,35)+'...':t}
            </button>
          ))}
        </div>

        {articles.length===0 && !generating && (
          <div style={{textAlign:'center',padding:'80px 0',color:'#4b5563'}}>
            <div style={{fontSize:48,marginBottom:16}}>📰</div>
            <p style={{fontSize:18,fontWeight:600,color:'#6b7280',marginBottom:8}}>Sin artículos aún</div>
            <p style={{fontSize:14,marginBottom:24}}>Genera tu primer artículo sobre Biwenger y fantasy LaLiga</p>
            <button onClick={()=>generateArticle()} style={{background:'#16a34a',color:'white',padding:'12px 28px',borderRadius:10,fontWeight:700,border:'none',cursor:'pointer',fontSize:16}}>
              Generar primer artículo →
            </button>
          </div>
        )}

        {generating && (
          <div style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:32,textAlign:'center',marginBottom:16}}>
            <p style={{fontSize:16,fontWeight:600,marginBottom:4}}>⚙️ Generando artículo...</p>
            <p style={{color:'#9ca3af',fontSize:14}}>La IA está escribiendo contenido SEO optimizado</p>
          </div>
        )}

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',gap:20}}>
          {articles.map((a,i) => (
            <div key={i} onClick={()=>setSelected(a)} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:20,cursor:'pointer',transition:'all 0.2s'}}
              onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(34,197,94,0.3)';(e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)';}}
              onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.08)';(e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.04)';}}>
              <div style={{display:'flex',gap:6,marginBottom:12,flexWrap:'wrap'}}>
                {(a.tags||[]).slice(0,2).map((t:string,j:number) => (
                  <span key={j} style={{fontSize:10,padding:'2px 8px',borderRadius:20,background:'rgba(34,197,94,0.1)',color:'#4ade80'}}>{t}</span>
                ))}
              </div>
              <h3 style={{fontSize:15,fontWeight:700,lineHeight:1.3,marginBottom:10}}>{a.title}</h3>
              <p style={{fontSize:13,color:'#9ca3af',lineHeight:1.5,marginBottom:14}}>{a.excerpt}</p>
              <p style={{fontSize:11,color:'#4b5563'}}>{new Date(a.publishedAt).toLocaleDateString('es-ES')} · {a.readTime||3} min</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
