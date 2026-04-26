'use client';
import { useState } from 'react';

const DEMO_SQUAD = [
  { id:1, name:"Ryan", pos:"PT", price:3560000, avgPts:5.2, status:"fit", team:"Real Betis", lastFive:[6,5,5,4,6], flag:"normal" },
  { id:2, name:"Eric García", pos:"DF", price:11480000, avgPts:6.5, status:"fit", team:"Girona", lastFive:[7,6,8,5,6], flag:"normal" },
  { id:3, name:"Catena", pos:"DF", price:5070000, avgPts:4.8, status:"fit", team:"Osasuna", lastFive:[5,4,6,3,5], flag:"normal" },
  { id:4, name:"De la Fuente", pos:"DF", price:2120000, avgPts:3.8, status:"fit", team:"Osasuna", lastFive:[4,3,4,3,4], flag:"normal" },
  { id:5, name:"Trent", pos:"DF", price:2350000, avgPts:4.2, status:"fit", team:"Real Madrid", lastFive:[5,4,4,3,5], flag:"normal" },
  { id:6, name:"Pedri", pos:"MC", price:14000000, avgPts:7.8, status:"fit", team:"Barcelona", lastFive:[8,7,9,6,8], flag:"boost" },
  { id:7, name:"Lo Celso", pos:"MC", price:6000000, avgPts:5.8, status:"fit", team:"Villarreal", lastFive:[6,5,7,5,6], flag:"normal" },
  { id:8, name:"Soler", pos:"MC", price:8000000, avgPts:5.5, status:"fit", team:"Valencia", lastFive:[6,5,6,4,6], flag:"normal" },
  { id:9, name:"Fran Beltrán", pos:"MC", price:3500000, avgPts:4.8, status:"fit", team:"Celta Vigo", lastFive:[5,5,4,4,5], flag:"normal" },
  { id:10, name:"Isco", pos:"MC", price:4500000, avgPts:0, status:"injured", team:"Real Betis", lastFive:[0,0,0,0,0], flag:"return" },
  { id:11, name:"Jordán", pos:"MC", price:2800000, avgPts:4.5, status:"fit", team:"Sevilla", lastFive:[5,4,4,5,4], flag:"normal" },
  { id:12, name:"Lewandowski", pos:"DL", price:18000000, avgPts:8.5, status:"fit", team:"Barcelona", lastFive:[9,8,10,7,9], flag:"boost" },
  { id:13, name:"Ayoze", pos:"DL", price:5000000, avgPts:5.5, status:"fit", team:"Real Betis", lastFive:[6,5,6,5,5], flag:"normal" },
  { id:14, name:"Mayoral", pos:"DL", price:4000000, avgPts:5.2, status:"fit", team:"Getafe", lastFive:[5,6,4,5,5], flag:"normal" },
  { id:15, name:"Mateo Joseph", pos:"DL", price:2000000, avgPts:4.0, status:"fit", team:"Espanyol", lastFive:[4,4,4,3,4], flag:"avoid" },
];

const POS: Record<string,string> = { PT:"POR", DF:"DEF", MC:"CEN", DL:"DEL" };
const FLAGS: Record<string,{label:string;color:string}> = {
  normal:{label:"Normal",color:"rgba(255,255,255,0.1)"},
  boost:{label:"↑ En racha",color:"rgba(34,197,94,0.2)"},
  avoid:{label:"✕ Evitar",color:"rgba(239,68,68,0.2)"},
  return:{label:"→ Vuelve",color:"rgba(59,130,246,0.2)"},
};

function fmt(n: number) { return n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e3?`${Math.round(n/1e3)}K`:`${n}`; }

function StatusBadge({status}:{status:string}) {
  const c: Record<string,string> = {fit:"#4ade80",injured:"#f87171",doubtful:"#fbbf24",suspended:"#f87171"};
  const l: Record<string,string> = {fit:"✓ Disponible",injured:"✗ Lesionado",doubtful:"? Duda",suspended:"✗ Sancionado"};
  return <span style={{fontSize:11,color:c[status]||"#9ca3af"}}>{l[status]||status}</span>;
}

function MiniBar({v}:{v:number}) {
  const pct = Math.min(v/12*100,100);
  const col = v>=7?"#4ade80":v>=4?"#fbbf24":"#f87171";
  return <div style={{width:14,height:3,background:'rgba(255,255,255,0.1)',borderRadius:2,overflow:'hidden'}}>
    <div style={{width:`${pct}%`,height:'100%',background:v>0?col:'transparent'}}/>
  </div>;
}

function Pitch({formation,eleven,captain}:{formation:string;eleven:string[];captain:string}) {
  const rows = [1,...formation.split("-").map(Number)];
  const W=300,H=340;
  const rowH = H/(rows.length+1);
  let idx=0;
  const spots: {name:string;x:number;y:number;isCap:boolean}[] = [];
  rows.forEach((cnt,ri) => {
    const y = H - rowH*(ri+0.7);
    for(let i=0;i<cnt;i++) {
      if(idx<eleven.length) {
        spots.push({name:eleven[idx],x:W/(cnt+1)*(i+1),y,isCap:eleven[idx]===captain});
        idx++;
      }
    }
  });
  const sn = (n:string) => n.split(" ")[0].substring(0,8);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{width:'100%',maxHeight:300,display:'block',borderRadius:10}}>
      <rect width={W} height={H} fill="#166534" rx={10}/>
      <line x1={0} y1={H/2} x2={W} y2={H/2} stroke="rgba(255,255,255,0.2)" strokeWidth={1}/>
      <circle cx={W/2} cy={H/2} r={26} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={1}/>
      <rect x={W*0.2} y={6} width={W*0.6} height={48} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={1}/>
      <rect x={W*0.2} y={H-54} width={W*0.6} height={48} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={1}/>
      {spots.map(({name,x,y,isCap}) => (
        <g key={name}>
          <circle cx={x} cy={y} r={15} fill={isCap?"#f59e0b":"white"} opacity={0.93}/>
          <text x={x} y={y+1} textAnchor="middle" dominantBaseline="middle" fontSize={6.5} fontWeight="700" fill={isCap?"#78350f":"#111"}>{sn(name)}</text>
          {isCap&&<><circle cx={x+11} cy={y-11} r={6} fill="#ef4444"/><text x={x+11} y={y-10} textAnchor="middle" dominantBaseline="middle" fontSize={7} fill="white" fontWeight="700">C</text></>}
        </g>
      ))}
    </svg>
  );
}

export default function Analyzer() {
  const [step, setStep] = useState<'connect'|'squad'|'context'|'result'>('connect');
  const [token, setToken] = useState('');
  const [squad, setSquad] = useState<typeof DEMO_SQUAD>([]);
  const [context, setContext] = useState({rival:'',difficulty:3,isHome:true});
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [connecting, setConnecting] = useState(false);
  const [scraping, setScraping] = useState(false);
  const [scrapeResult, setScrapeResult] = useState<{flags:Record<string,string>;news:any[];sources:string[];scrapedAt:string}|null>(null);

  const connectBiwenger = async () => {
    setConnecting(true); setError('');
    try {
      const res = await fetch('/api/squad', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({token}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error');
      setSquad(data.players.map((p:any) => ({...p, flag:'normal'})));
      setStep('squad');
    } catch(e:any) { setError(e.message); }
    finally { setConnecting(false); }
  };

  const useDemoMode = () => { setSquad(DEMO_SQUAD.map(p=>({...p}))); setStep('squad'); };

  const scrapeNews = async () => {
    if (!squad.length) return;
    setScraping(true);
    try {
      const res = await fetch('/api/flags', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ players: squad })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setScrapeResult(data);
      // Auto-aplicar flags detectados a la plantilla
      if (data.flags && Object.keys(data.flags).length > 0) {
        setSquad(s => s.map(p => {
          const detected = data.flags[p.name];
          if (!detected) return p;
          const flagMap: Record<string,string> = { injured:'avoid', doubtful:'avoid', fit:'return', boost:'boost' };
          return { ...p, flag: flagMap[detected] || p.flag };
        }));
      }
    } catch(e:any) { console.error(e); }
    finally { setScraping(false); }
  };

  const setFlag = (id:number, flag:string) => {
    setSquad(s => s.map(p => p.id===id ? {...p, flag: p.flag===flag?'normal':flag} : p));
  };

  const analyze = async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/analyze', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({squad,context}) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Error IA');
      setResult(data); setStep('result');
    } catch(e:any) { setError(e.message); }
    finally { setLoading(false); }
  };

  const byPos: Record<string,typeof DEMO_SQUAD> = {PT:[],DF:[],MC:[],DL:[]};
  squad.forEach(p => { if(byPos[p.pos]) byPos[p.pos].push(p); });

  const steps = ['Conectar','Plantilla','Partido','Análisis'];

  return (
    <main style={{minHeight:'100vh',background:'#0a0f0a',color:'#f1f5f9'}}>
      {/* NAV */}
      <nav style={{padding:'16px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
        <a href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none',color:'#f1f5f9'}}>
          <div style={{width:32,height:32,background:'#16a34a',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:16}}>B</div>
          <span style={{fontWeight:700,fontSize:18}}>BiwengerIA</span>
        </a>
        <div style={{display:'flex',gap:6}}>
          {steps.map((s,i) => {
            const active = ['connect','squad','context','result'][i] === step;
            return <span key={s} style={{fontSize:12,padding:'4px 10px',borderRadius:20,background:active?'rgba(34,197,94,0.2)':'transparent',color:active?'#4ade80':'#6b7280',border:active?'1px solid rgba(34,197,94,0.3)':'1px solid transparent'}}>{i+1}. {s}</span>;
          })}
        </div>
      </nav>

      <div style={{maxWidth:700,margin:'0 auto',padding:'32px 20px'}}>

        {/* STEP 1: CONNECT */}
        {step==='connect' && (
          <div>
            <h1 style={{fontSize:28,fontWeight:800,marginBottom:8}}>Conecta tu plantilla</h1>
            <p style={{color:'#9ca3af',marginBottom:32,fontSize:15}}>Usa tu token de sesión de Biwenger o prueba con una plantilla demo.</p>

            <div style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:14,padding:24,marginBottom:16}}>
              <h3 style={{fontSize:16,fontWeight:700,marginBottom:4}}>Token de Biwenger</h3>
              <p style={{fontSize:13,color:'#9ca3af',marginBottom:16,lineHeight:1.6}}>
                Entra en biwenger.as.com → Abre DevTools (F12) → Network → haz clic en cualquier página → busca una petición a <code style={{fontSize:11,background:'rgba(255,255,255,0.1)',padding:'1px 4px',borderRadius:3}}>api.biwenger.com</code> → copia el header <code style={{fontSize:11,background:'rgba(255,255,255,0.1)',padding:'1px 4px',borderRadius:3}}>X-Session-Token</code>
              </p>
              <input value={token} onChange={e=>setToken(e.target.value)} placeholder="eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9..." style={{fontFamily:'monospace',fontSize:12,marginBottom:10,background:'rgba(0,0,0,0.3)',borderColor:'rgba(255,255,255,0.15)'}}/>
              {error && <p style={{color:'#f87171',fontSize:13,marginBottom:10}}>{error}</p>}
              <button onClick={connectBiwenger} disabled={!token||connecting} style={{background:'#16a34a',color:'white',padding:'10px 20px',borderRadius:8,fontWeight:700,border:'none',cursor:'pointer',opacity:(!token||connecting)?0.5:1,width:'100%'}}>
                {connecting ? 'Conectando...' : 'Conectar con Biwenger →'}
              </button>
            </div>

            <div style={{textAlign:'center',color:'#4b5563',margin:'20px 0',fontSize:13}}>— o —</div>

            <button onClick={useDemoMode} style={{background:'rgba(255,255,255,0.06)',color:'#f1f5f9',padding:'12px 24px',borderRadius:10,fontWeight:600,border:'1px solid rgba(255,255,255,0.1)',cursor:'pointer',width:'100%',fontSize:15}}>
              Probar con plantilla demo →
            </button>
          </div>
        )}

        {/* STEP 2: SQUAD */}
        {step==='squad' && (
          <div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24}}>
              <div>
                <h1 style={{fontSize:24,fontWeight:800,marginBottom:4}}>Tu plantilla</h1>
                <p style={{color:'#9ca3af',fontSize:14}}>{squad.length} jugadores · Marca el contexto de cada uno</p>
              </div>
              <button onClick={()=>setStep('context')} style={{background:'#16a34a',color:'white',padding:'10px 20px',borderRadius:8,fontWeight:700,border:'none',cursor:'pointer'}}>Siguiente →</button>
            </div>

            <div style={{background:'rgba(255,255,255,0.03)',borderRadius:10,padding:'12px 16px',marginBottom:20,display:'flex',gap:16,flexWrap:'wrap'}}>
              {Object.entries(FLAGS).map(([k,{label,color}]) => (
                <span key={k} style={{fontSize:12,padding:'4px 10px',borderRadius:20,background:color,border:'1px solid rgba(255,255,255,0.1)'}}>{label}</span>
              ))}
            </div>

            {(['PT','DF','MC','DL'] as const).map(pos => (
              <div key={pos} style={{marginBottom:24}}>
                <p style={{fontSize:11,fontWeight:600,color:'#6b7280',marginBottom:8,letterSpacing:1}}>{POS[pos]} — {byPos[pos].length}</p>
                {byPos[pos].map(p => (
                  <div key={p.id} style={{background:'rgba(255,255,255,0.04)',border:`1px solid rgba(255,255,255,0.08)`,borderLeft:`3px solid ${p.flag==='boost'?'#22c55e':p.flag==='avoid'?'#ef4444':p.flag==='return'?'#3b82f6':'transparent'}`,borderRadius:10,padding:'12px 14px',marginBottom:6}}>
                    <div style={{display:'flex',alignItems:'center',gap:8}}>
                      <span style={{fontSize:10,fontWeight:600,padding:'2px 6px',borderRadius:4,background:'rgba(255,255,255,0.1)',color:'#9ca3af',flexShrink:0}}>{POS[p.pos]}</span>
                      <span style={{flex:1,fontWeight:600,fontSize:14}}>{p.name}</span>
                      <StatusBadge status={p.status}/>
                      <span style={{fontSize:12,color:'#6b7280',marginLeft:8}}>{fmt(p.price)}</span>
                      <span style={{fontSize:14,fontWeight:700,color:'#22c55e',minWidth:28,textAlign:'right'}}>{p.avgPts}</span>
                    </div>
                    <div style={{display:'flex',alignItems:'center',gap:3,marginTop:8}}>
                      {p.lastFive.map((v,i) => <MiniBar key={i} v={v}/>)}
                      <span style={{fontSize:11,color:'#6b7280',marginLeft:4,flex:1}}>últimas 5</span>
                      <div style={{display:'flex',gap:4}}>
                        {(['boost','avoid','return'] as const).map(f => (
                          <button key={f} onClick={()=>setFlag(p.id,f)} style={{fontSize:11,padding:'3px 8px',borderRadius:6,background:p.flag===f?FLAGS[f].color:'rgba(255,255,255,0.05)',border:`1px solid ${p.flag===f?'rgba(255,255,255,0.2)':'rgba(255,255,255,0.08)'}`,color:'#d1d5db',cursor:'pointer'}}>
                            {FLAGS[f].label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            {/* SCRAPING PANEL */}
            <div style={{background:'rgba(255,255,255,0.03)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:12,padding:20,marginBottom:16}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
                <div>
                  <p style={{fontWeight:700,fontSize:15,marginBottom:2}}>🔍 Actualizar con noticias reales</p>
                  <p style={{fontSize:12,color:'#9ca3af'}}>Scraping automático de Relevo, AS, Marca y Sport para detectar lesiones y rachas</p>
                </div>
                <button onClick={scrapeNews} disabled={scraping} style={{background:scraping?'rgba(255,255,255,0.05)':'rgba(34,197,94,0.15)',color:scraping?'#6b7280':'#4ade80',padding:'8px 16px',borderRadius:8,border:'1px solid rgba(34,197,94,0.3)',cursor:'pointer',fontWeight:600,fontSize:13,flexShrink:0,marginLeft:12}}>
                  {scraping ? '⚙️ Buscando...' : '↻ Escanear ahora'}
                </button>
              </div>

              {scrapeResult && (
                <div>
                  <div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}>
                    <span style={{fontSize:11,padding:'3px 8px',borderRadius:20,background:'rgba(34,197,94,0.1)',color:'#4ade80'}}>
                      ✓ {Object.keys(scrapeResult.flags).length} jugadores detectados
                    </span>
                    {scrapeResult.sources.map((s:string) => (
                      <span key={s} style={{fontSize:11,padding:'3px 8px',borderRadius:20,background:'rgba(255,255,255,0.07)',color:'#9ca3af'}}>{s}</span>
                    ))}
                    <span style={{fontSize:11,color:'#4b5563',marginLeft:'auto'}}>
                      {new Date(scrapeResult.scrapedAt).toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'})}
                    </span>
                  </div>

                  {scrapeResult.news.slice(0,5).map((n:any,i:number) => (
                    <div key={i} style={{padding:'8px 0',borderBottom:'1px solid rgba(255,255,255,0.05)',display:'flex',gap:10,alignItems:'flex-start'}}>
                      <span style={{fontSize:10,padding:'2px 6px',borderRadius:4,background:'rgba(255,255,255,0.08)',color:'#9ca3af',flexShrink:0,marginTop:1}}>{n.source}</span>
                      <div style={{flex:1}}>
                        <p style={{fontSize:12,fontWeight:600,marginBottom:2,lineHeight:1.3}}>{n.title}</p>
                        {n.players.length>0 && (
                          <div style={{display:'flex',gap:4,flexWrap:'wrap'}}>
                            {n.players.map((p:string,j:number) => {
                              const flag = scrapeResult.flags[p];
                              const col = flag==='injured'?'#f87171':flag==='doubtful'?'#fbbf24':flag==='fit'?'#4ade80':flag==='boost'?'#22c55e':'#9ca3af';
                              return <span key={j} style={{fontSize:10,color:col}}>● {p}</span>;
                            })}
                          </div>
                        )}
                      </div>
                      {n.url && <a href={n.url} target="_blank" rel="noopener noreferrer" style={{fontSize:10,color:'#6b7280',flexShrink:0}}>↗</a>}
                    </div>
                  ))}

                  <p style={{fontSize:11,color:'#4b5563',marginTop:8}}>Los flags se han aplicado automáticamente a tu plantilla. Revisa y ajusta si es necesario.</p>
                </div>
              )}
            </div>

            <button onClick={()=>setStep('context')} style={{background:'#16a34a',color:'white',padding:'12px',borderRadius:10,fontWeight:700,border:'none',cursor:'pointer',width:'100%',fontSize:16}}>
              Configurar partido →
            </button>
          </div>
        )}

        {/* STEP 3: CONTEXT */}
        {step==='context' && (
          <div>
            <h1 style={{fontSize:24,fontWeight:800,marginBottom:8}}>Contexto del partido</h1>
            <p style={{color:'#9ca3af',marginBottom:32,fontSize:15}}>Información sobre la próxima jornada para afinar el análisis.</p>

            <div style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.1)',borderRadius:14,padding:24,display:'flex',flexDirection:'column',gap:20}}>
              <div>
                <label style={{fontSize:13,color:'#9ca3af',display:'block',marginBottom:6}}>Rival principal (opcional)</label>
                <input value={context.rival} onChange={e=>setContext(p=>({...p,rival:e.target.value}))} placeholder="Ej: Real Madrid, Atlético de Madrid..."/>
              </div>

              <div>
                <label style={{fontSize:13,color:'#9ca3af',display:'block',marginBottom:6}}>Dificultad general de la jornada: {context.difficulty}/5</label>
                <input type="range" min={1} max={5} step={1} value={context.difficulty} onChange={e=>setContext(p=>({...p,difficulty:+e.target.value}))} style={{background:'transparent',border:'none',padding:0,width:'100%'}}/>
                <div style={{display:'flex',justifyContent:'space-between',fontSize:11,color:'#6b7280'}}>
                  <span>Muy fácil</span><span>Muy difícil</span>
                </div>
              </div>

              <div>
                <label style={{fontSize:13,color:'#9ca3af',display:'block',marginBottom:8}}>Condición</label>
                <div style={{display:'flex',gap:8}}>
                  {[{v:true,l:'🏠 Local'},{v:false,l:'✈️ Visitante'}].map(({v,l}) => (
                    <button key={l} onClick={()=>setContext(p=>({...p,isHome:v}))} style={{flex:1,padding:'10px',borderRadius:8,border:`1px solid ${context.isHome===v?'rgba(34,197,94,0.5)':'rgba(255,255,255,0.1)'}`,background:context.isHome===v?'rgba(34,197,94,0.1)':'rgba(255,255,255,0.04)',color:'#f1f5f9',cursor:'pointer',fontWeight:context.isHome===v?700:400}}>
                      {l}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && <p style={{color:'#f87171',fontSize:13,marginTop:12}}>{error}</p>}

            <button onClick={analyze} disabled={loading} style={{background:'#16a34a',color:'white',padding:'14px',borderRadius:10,fontWeight:700,border:'none',cursor:'pointer',width:'100%',fontSize:16,marginTop:20,opacity:loading?0.7:1}}>
              {loading ? '⚙️ Analizando con IA...' : '🤖 Generar análisis IA →'}
            </button>
          </div>
        )}

        {/* STEP 4: RESULT */}
        {step==='result' && result && (
          <div>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:24}}>
              <h1 style={{fontSize:24,fontWeight:800}}>Análisis IA</h1>
              <button onClick={()=>setStep('context')} style={{background:'rgba(255,255,255,0.07)',color:'#f1f5f9',padding:'8px 16px',borderRadius:8,border:'1px solid rgba(255,255,255,0.1)',cursor:'pointer',fontSize:13}}>↺ Regenerar</button>
            </div>

            {/* Razonamiento */}
            <div style={{background:'rgba(34,197,94,0.07)',border:'1px solid rgba(34,197,94,0.2)',borderRadius:12,padding:20,marginBottom:20}}>
              <p style={{fontSize:14,lineHeight:1.7,color:'#d1fae5'}}>{result.razonamiento}</p>
              <div style={{display:'flex',gap:8,marginTop:12,flexWrap:'wrap'}}>
                {(result.alertas||[]).map((a:string,i:number) => (
                  <span key={i} style={{fontSize:12,padding:'4px 10px',borderRadius:20,background:'rgba(251,191,36,0.15)',color:'#fbbf24',border:'1px solid rgba(251,191,36,0.2)'}}>{a}</span>
                ))}
              </div>
            </div>

            {/* Métricas */}
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginBottom:20}}>
              {[
                ['Formación', result.formacion],
                ['Capitán', result.capitan?.split(' ')[0]],
                ['Puntos est.', result.puntuacion_estimada],
              ].map(([l,v]) => (
                <div key={l} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:10,padding:16,textAlign:'center'}}>
                  <div style={{fontSize:11,color:'#6b7280',marginBottom:4,textTransform:'uppercase',letterSpacing:1}}>{l}</div>
                  <div style={{fontSize:22,fontWeight:800,color:'#22c55e'}}>{v}</div>
                </div>
              ))}
            </div>

            {/* Pitch */}
            <div style={{marginBottom:20}}>
              <Pitch formation={result.formacion||"4-3-3"} eleven={result.once||[]} captain={result.capitan||""}/>
            </div>

            {/* Banquillo */}
            <div style={{marginBottom:20}}>
              <p style={{fontSize:12,fontWeight:600,color:'#6b7280',marginBottom:10,letterSpacing:1}}>BANQUILLO</p>
              <div style={{display:'flex',gap:8,flexWrap:'wrap'}}>
                {(result.banquillo||[]).map((n:string,i:number) => (
                  <span key={i} style={{fontSize:13,padding:'6px 14px',borderRadius:20,background:'rgba(255,255,255,0.06)',border:'1px solid rgba(255,255,255,0.1)'}}>{i+1}. {n}</span>
                ))}
              </div>
            </div>

            {/* Fichajes */}
            {(result.fichajes||[]).length>0 && (
              <div>
                <p style={{fontSize:12,fontWeight:600,color:'#6b7280',marginBottom:10,letterSpacing:1}}>FICHAJES RECOMENDADOS</p>
                {(result.fichajes||[]).map((f:any,i:number) => (
                  <div key={i} style={{background:'rgba(255,255,255,0.04)',border:'1px solid rgba(255,255,255,0.08)',borderRadius:10,padding:16,marginBottom:8}}>
                    <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:6}}>
                      <span style={{color:'#f87171',fontWeight:600,fontSize:14}}>✗ {f.vender}</span>
                      <span style={{color:'#6b7280'}}>→</span>
                      <span style={{color:'#4ade80',fontWeight:600,fontSize:14}}>✓ {f.comprar}</span>
                      {f.precio_estimado && <span style={{fontSize:12,color:'#9ca3af',marginLeft:'auto'}}>{f.precio_estimado}</span>}
                    </div>
                    <p style={{fontSize:13,color:'#9ca3af',lineHeight:1.5}}>{f.razon}</p>
                  </div>
                ))}
              </div>
            )}

            <button onClick={()=>{setStep('connect');setResult(null);setSquad([]);}} style={{background:'rgba(255,255,255,0.06)',color:'#f1f5f9',padding:'12px',borderRadius:10,border:'1px solid rgba(255,255,255,0.1)',cursor:'pointer',width:'100%',fontSize:14,marginTop:16}}>
              Nueva plantilla
            </button>
          </div>
        )}

        {step==='result' && loading && (
          <div style={{textAlign:'center',padding:'60px 0'}}>
            <div style={{fontSize:40,marginBottom:16}}>⚙️</div>
            <p style={{fontSize:18,fontWeight:700,marginBottom:8}}>Analizando tu plantilla...</p>
            <p style={{color:'#9ca3af',fontSize:14}}>La IA evalúa {squad.length} jugadores con el contexto del partido</p>
          </div>
        )}
      </div>
    </main>
  );
}
