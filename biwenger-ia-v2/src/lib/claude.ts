const API = "https://api.anthropic.com/v1/messages";

export async function askClaude(prompt: string): Promise<string> {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: "Eres experto en fantasy LaLiga Biwenger España. Responde siempre en español.",
      messages: [{ role: "user", content: prompt }],
    }),
  });
  const data = await res.json();
  return data.content?.[0]?.text || "";
}

export async function analyzeSquad(squad: any[], context: any): Promise<any> {
  const flagDesc = (f: string) => ({ boost:"en racha esta semana (priorizar)", avoid:"duda o riesgo (banquillo/fuera)", return:"vuelve de lesión (evaluar por reputación histórica, sus últimas 5 jornadas estarán en 0 por lesión - NO usarlas para penalizarle)", normal:"sin contexto especial" })[f] || "";
  
  const squadInfo = squad.map(p => ({
    nombre: p.name, posicion: p.pos, precio_millones: (p.price/1e6).toFixed(1) + "M",
    media_puntos: p.avgPts, estado: p.status, equipo: p.team,
    ultimas_5_jornadas: p.lastFive,
    contexto_usuario: flagDesc(p.flag || "normal"),
  }));

  const prompt = \`Analiza esta plantilla de Biwenger y decide el mejor once para la próxima jornada.

PLANTILLA:
\${JSON.stringify(squadInfo, null, 2)}

PARTIDO:
- Rival: \${context.rival || "desconocido"}
- Dificultad del rival (1=fácil, 5=muy difícil): \${context.difficulty || 3}
- Condición: \${context.isHome ? "Local" : "Visitante"}

REGLAS IMPORTANTES:
1. Jugadores con estado "injured" SIN contexto "vuelve de lesión" -> NO PUEDEN JUGAR
2. Jugadores con contexto "en racha" -> priorizar en el once
3. Jugadores con contexto "duda o riesgo" -> banquillo o fuera
4. Jugadores que "vuelven de lesión" -> evaluar por su CALIDAD HISTÓRICA (¿es Isco o es un suplente cualquiera?) NO por las últimas 5 jornadas que estarán a 0
5. El capitán DOBLA puntos: elige el más diferencial esta jornada concreta
6. Formación válida: exactamente 11 titulares (1PT + min 3DF + min 2DL + resto MC)
7. Banquillo: exactamente 4 suplentes por orden de relevancia como comodín

Responde SOLO con JSON (sin markdown):
{
  "formacion": "4-3-3",
  "once": ["Nombre1","Nombre2","Nombre3","Nombre4","Nombre5","Nombre6","Nombre7","Nombre8","Nombre9","Nombre10","Nombre11"],
  "capitan": "Nombre",
  "vicecapitan": "Nombre",
  "banquillo": ["N1","N2","N3","N4"],
  "fichajes": [
    {"vender":"Nombre actual","comprar":"Jugador recomendado del mercado","posicion":"MC","precio_estimado":"5M","razon":"Explicación clara de por qué este fichaje mejora la plantilla"},
    {"vender":"Nombre actual","comprar":"Jugador recomendado del mercado","posicion":"DL","precio_estimado":"8M","razon":"Explicación clara"}
  ],
  "razonamiento": "Explicación de 3-4 oraciones de las decisiones clave del once y el capitán",
  "alertas": ["Alerta concreta sobre lesión/duda/rotación que afecte a la jornada"],
  "puntuacion_estimada": 68
}\`;

  const text = await askClaude(prompt);
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}

export async function generateNewsArticle(topic: string): Promise<any> {
  const prompt = \`Escribe un artículo de calidad sobre fantasy LaLiga / Biwenger sobre el tema: "\${topic}"

El artículo debe:
- Tener título SEO atractivo (max 60 caracteres)
- Ser útil para managers de Biwenger y Comunio
- Incluir consejos concretos y accionables
- Mínimo 350 palabras
- Usar lenguaje natural, no robótico

Responde SOLO con JSON (sin markdown):
{
  "title": "Título SEO",
  "slug": "titulo-para-url",
  "excerpt": "Meta description de 150 chars max para SEO",
  "body": "<p>Contenido HTML completo con etiquetas p, h2, ul, li...</p>",
  "tags": ["biwenger","fantasy laliga","tag3"],
  "readTime": 3
}\`;

  const text = await askClaude(prompt);
  const clean = text.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
}