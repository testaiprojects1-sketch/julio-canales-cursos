# Julio Canales Cursos

Sitio de marketing para los **cursos online** de Julio Canales (tatuaje).
Compra por WhatsApp + pago a billetera electrónica / transferencia (Chile).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Contenido editable en [`src/content/site.ts`](src/content/site.ts)
- Deploy: GitHub → Vercel

## Desarrollo local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Qué editar (contenido)

En `src/content/site.ts`:

1. **`site.whatsapp.number`** — número de Chile sin `+` ni espacios (ej. `56987654321`)
2. **`courses`** — títulos, precios CLP, temarios, FAQ
3. **`site.youtube.videos`** — IDs reales de YouTube
4. **`site.socials`** — Instagram / YouTube / academia

## Páginas

| Ruta | Descripción |
|------|-------------|
| `/` | Home + destacados |
| `/cursos` | Catálogo de bundles |
| `/cursos/[slug]` | Detalle + CTA WhatsApp |
| `/como-comprar` | Paso a paso de compra |
| `/youtube` | Videos embebidos |

## Deploy

1. Push a GitHub
2. Importa el repo en [Vercel](https://vercel.com)
3. Framework preset: Next.js (detectado automático)
4. Sin variables de entorno en v1
