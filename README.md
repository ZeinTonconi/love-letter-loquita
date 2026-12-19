# love-letter-loquita ❤️

Una pequeña web con un sobre que se abre y revela cartas, una por día.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- Framer Motion
- Axios

## Cómo funciona

- Al abrir la página se muestra un sobre sobre un fondo de fotos aleatorias.
- Al hacer clic, se abre la carta más reciente ya desbloqueada.
- Las cartas están en `public/db.json` y se desbloquean según su fecha (hora de Bolivia, `America/La_Paz`).
- Con los botones "Anterior" / "Siguiente" se navega entre las cartas disponibles.

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # type-check + build de producción
npm run lint     # ESLint
npm run preview  # previsualizar el build
```

## Agregar una carta

Añade un objeto a `letters` en `public/db.json`:

```json
{
  "id": 24,
  "title": "Título",
  "content": "Texto de la carta",
  "quote": "Frase final",
  "date": "YYYY-MM-DD"
}
```
