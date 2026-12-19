# Anotador

Marcador de puntos para juegos de cartas. Funciona como PWA: se instala en el
teléfono y sigue andando sin conexión.

## Juegos

| Juego | Modo | Gana |
| --- | --- | --- |
| Truco | Puntos por equipo, hasta 30 | Equipo que llega a 30 |
| Berenjena | Puntos por ronda | Total más alto |
| Pedro | Puntos por ronda | Total más bajo |
| Chinchón | Puntos por ronda | Total más bajo |
| Chancho va! | Letras CHANCHO | Completa la palabra |

## Stack

- Next.js 16 (App Router) + React 19
- TypeScript con `strict`
- Tailwind CSS v4 y componentes de shadcn/ui
- Zustand con `persist` para guardar la partida en `localStorage`
- PWA manual: `public/sw.js` + `app/manifest.ts`
- `bun fmt` para formato y ESLint para errores

## Desarrollo

```bash
bun install
bun run dev     # http://localhost:3000
bun run build   # build de producción
bun run start   # sirve el build
bun run lint    # bun lint (usa eslint.config.mjs): React, Next y TypeScript
bun run format  # bun fmt: reescribe el formato
bun run format:check  # falla si algo no está formateado
```

Para probar desde el teléfono en la red local, `allowedDevOrigins` en
`next.config.ts` ya habilita `192.168.0.*`. Si tu red usa otro rango, cambialo
o Next devuelve 403 en los assets y la página no hidrata.

## Estructura

```
src/
  app/
    [slug]/          # una ruta estática por juego (generateStaticParams)
    icon.tsx         # íconos PWA generados (192 y 512)
    manifest.ts
  components/
    game/            # piezas compartidas por los juegos por ronda
    berenjena/       # entrada del carousel de Berenjena
    chancho/         # tablero de Chancho va!
    truco/           # tablero de Truco
  hooks/             # hidratación de los stores persistidos
  stores/            # estado por juego (zustand + persist)
public/sw.js         # service worker (app shell + offline)
```

## Cómo agregar un juego

1. Si es un juego por ronda, creá el store:

   ```ts
   // src/stores/mijuego.ts
   import { createRoundGameStore } from './create-game-store'

   export const useMiJuego = createRoundGameStore('mijuego-store')
   ```

2. Sumá la entrada en `src/lib/data.ts` (id, nombre, descripción, ícono).
3. Creá `src/components/mijuego/index.tsx` componiendo `RoundGameScreen`,
   `RoundScoreboard` y `RoundDrawer`.
4. Agregá el caso en `src/app/[slug]/page.tsx`. La ruta se prerenderiza sola
   porque los slugs salen de `games`.

## Notas de persistencia

Los stores se hidratan en el cliente con `skipHydration` y el hook
`useStoreHydration`. Eso mantiene el HTML del servidor y el primer render del
cliente idénticos, y evita errores de hidratación. Si agregás un store
persistido, usá el mismo patrón.
