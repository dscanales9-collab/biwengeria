# BiwengerIA 🏆

Analizador de fantasy LaLiga (Biwenger) con Inteligencia Artificial.

## Stack
- **Frontend**: Next.js 14 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **IA**: Claude Sonnet (Anthropic)
- **Datos**: API no oficial de Biwenger + modo demo
- **Deploy**: Vercel (gratis hasta 100k requests/mes)

## Funcionalidades
- 🔌 Conexión con plantilla real de Biwenger via token JWT
- 🤖 Análisis IA del mejor once + capitán
- 📈 Recomendaciones de fichajes con razonamiento
- ⚠️ Alertas de lesiones, rotaciones y riesgo
- 📰 Generador de noticias SEO sobre fantasy LaLiga
- 🏟️ Vista de campo interactiva con formación

## Instalación local

```bash
npm install
cp .env.example .env.local
# Edita .env.local y añade tu ANTHROPIC_API_KEY
npm run dev
```

## Deploy en Vercel

1. Sube el proyecto a GitHub
2. Conecta el repo en vercel.com
3. Añade la variable de entorno `ANTHROPIC_API_KEY`
4. Deploy automático

## Cómo obtener el token de Biwenger

1. Entra en biwenger.as.com con tu cuenta
2. Abre DevTools (F12) → pestaña Network
3. Haz clic en cualquier sección de la web
4. Busca una petición a `api.biwenger.com`
5. Copia el header `X-Session-Token`

## Monetización potencial
- AdSense en la página de noticias
- Suscripción premium para análisis ilimitados
- Canal de Telegram con resumen semanal

## Roadmap
- [ ] Scraping automático de noticias de lesiones
- [ ] Notificaciones de fichajes recomendados
- [ ] Comparador de jugadores
- [ ] Análisis de precio vs puntos (value picks)
- [ ] Bot de Telegram integrado

## Sistema de scraping de noticias

El analizador ahora incluye scraping automático de medios españoles:

### Fuentes monitorizadas
- **Relevo** — noticias de LaLiga en tiempo real
- **AS** — sección de fantasy fútbol
- **Marca** — noticias de fútbol español
- **Sport** — noticias de fútbol

### Cómo funciona
1. El usuario hace clic en "Escanear ahora" en la pantalla de plantilla
2. El servidor consulta los RSS de los 4 medios
3. Detecta menciones de jugadores de tu plantilla
4. Clasifica cada mención: lesionado / duda / disponible / en racha
5. Claude interpreta el contexto para mayor precisión
6. Los flags se aplican automáticamente a tu plantilla
7. El usuario puede revisarlos y ajustar antes del análisis

### Limitaciones
- Depende de lo que publiquen los medios en sus RSS
- Noticias de últimas horas pueden no aparecer hasta la siguiente actualización
- Cache de 30 minutos para no sobrecargar los RSS
- El usuario siempre puede ajustar flags manualmente
