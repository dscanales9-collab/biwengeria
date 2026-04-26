'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main style={{minHeight:'100vh',background:'#0a0f0a',color:'#f1f5f9'}}>
      {/* NAV */}
      <nav style={{padding:'16px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <div style={{width:32,height:32,background:'#16a34a',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:16}}>B</div>
          <span style={{fontWeight:700,fontSize:18}}>BiwengerIA</span>
        </div>
        <div style={{display:'flex',gap:16,fontSize:14}}>
          <Link href="/analyzer" style={{color:'#9ca3af',textDecoration:'none'}}>Analizador</Link>
          <Link href="/noticias" style={{color:'#9ca3af',textDecoration:'none'}}>Noticias</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{textAlign:'center',padding:'80px 24px 60px'}}>
        <div style={{display:'inline-block',padding:'4px 12px',background:'rgba(34,197,94,0.1)',border:'1px solid rgba(34,197,94,0.3)',borderRadius:20,fontSize:12,color:'#4ade80',marginBottom:24}}>
          Impulsado por Inteligencia Artificial
        </div>
        <h1 style={{fontSize:'clamp(32px,6vw,56px)',fontWeight:800,lineHeight:1.1,marginBottom:20}}>
          El mejor once de<br/><span style={{color:'#22c55e'}}>Biwenger</span>, cada jornada
        </h1>
        <p style={{fontSize:18,color:'#9ca3af',maxWidth:520,margin:'0 auto 40px',lineHeight:1.6}}>
          IA que analiza tu plantilla, detecta las mejores alineaciones y recomienda fichajes con impacto real en puntos.
        </p>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <Link href="/analyzer" style={{background:'#16a34a',color:'white',padding:'14px 28px',borderRadius:10,fontWeight:700,textDecoration:'none',fontSize:16}}>
            Analizar mi plantilla →
          </Link>
          <Link href="/noticias" style={{background:'rgba(255,255,255,0.07)',color:'#f1f5f9',padding:'14px 28px',borderRadius:10,fontWeight:600,textDecoration:'none',fontSize:16,border:'1px solid rgba(255,255,255,0.1)'}}>
            Ver noticias
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{maxWidth:960,margin:'0 auto',padding:'0 24px 80px',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:20}}>
        {[
          {icon:'⚽', title:'Once óptimo', desc:'La IA selecciona los 11 titulares con mejor proyección de puntos según el rival y el contexto de cada jugador.'},
          {icon:'📈', title:'Fichajes clave', desc:'Detecta qué jugadores vender y qué fichar para maximizar puntos y valor de mercado antes de cada jornada.'},
          {icon:'🏆', title:'Análisis del capitán', desc:'Identifica el jugador más diferencial de tu plantilla para doblar puntos donde más importa.'},
          {icon:'📰', title:'Noticias con IA', desc:'Artículos SEO sobre fantasy LaLiga generados con IA: lesiones, rachas, recomendaciones de jornada.'},
          {icon:'⚠️', title:'Alertas de riesgo', desc:'Detecta jugadores con baja probabilidad de titular, dudas por lesión o exceso de partidos acumulados.'},
          {icon:'🔄', title:'Jugadores en forma', desc:'Identifica rachas positivas y negativas en las últimas 5 jornadas para optimizar el banquillo.'},
        ].map((f,i) => (
          <div key={i} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:24}}>
            <div style={{fontSize:28,marginBottom:12}}>{f.icon}</div>
            <h3 style={{fontSize:16,fontWeight:700,marginBottom:8}}>{f.title}</h3>
            <p style={{fontSize:14,color:'#9ca3af',lineHeight:1.6}}>{f.desc}</p>
          </div>
        ))}
      </section>

      {/* STATS */}
      <section style={{background:'rgba(34,197,94,0.05)',borderTop:'1px solid rgba(34,197,94,0.1)',borderBottom:'1px solid rgba(34,197,94,0.1)',padding:'48px 24px'}}>
        <div style={{maxWidth:720,margin:'0 auto',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20,textAlign:'center'}}>
          {[['LaLiga','Jugadores analizados'],['Sofascore','Sistema de puntos'],['IA','Análisis por jornada']].map(([n,l],i) => (
            <div key={i}>
              <div style={{fontSize:28,fontWeight:800,color:'#22c55e'}}>{n}</div>
              <div style={{fontSize:13,color:'#6b7280',marginTop:4}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{textAlign:'center',padding:'80px 24px'}}>
        <h2 style={{fontSize:32,fontWeight:800,marginBottom:16}}>Empieza a ganar jornadas</h2>
        <p style={{color:'#9ca3af',marginBottom:32,fontSize:16}}>Conecta tu plantilla de Biwenger y deja que la IA haga el trabajo.</p>
        <Link href="/analyzer" style={{background:'#16a34a',color:'white',padding:'16px 36px',borderRadius:10,fontWeight:700,textDecoration:'none',fontSize:17}}>
          Analizar mi plantilla gratis →
        </Link>
      </section>

      <footer style={{borderTop:'1px solid rgba(255,255,255,0.08)',padding:'24px',textAlign:'center',fontSize:13,color:'#4b5563'}}>
        BiwengerIA — Análisis de fantasy LaLiga con IA · No oficial · Puntuación Sofascore
      </footer>
    </main>
  );
}
