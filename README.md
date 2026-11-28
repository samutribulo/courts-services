# Court Services

Landing estática en Astro y CSS para servicios de mantenimiento y renovación de canchas de pádel en la Argentina. El proyecto usa Node 22.23.4 o superior y npm.

## Vista local

```bash
npm ci
npm run dev
```

## Compilación para publicar

Copiá `.env.example` a `.env` y completá `SITE_URL` con el dominio HTTPS definitivo. También podés definir la variable en la configuración del alojamiento.

```bash
npm run build
npm run preview
```

El resultado se genera en `dist/`. Con el dominio configurado, la compilación genera el enlace canónico, la imagen para compartir, el sitemap y su referencia en `robots.txt`. Si falta el dominio, la vista local usa `noindex` y bloquea el rastreo. Después de publicar, verificá el dominio en Google Search Console y enviá `/sitemap.xml`.

Los paquetes, servicios y enlaces de WhatsApp se editan en `src/pages/index.astro`. Los enlaces usan el número de la tarjeta, +54 9 11 2545 5606. El logo se extrajo de la tarjeta y se adaptó a un fondo transparente. La portada es una ilustración generada y está identificada como tal en la página. La paleta web toma el azul marino, el celeste y el blanco de la tarjeta. Sus variables de color están en `src/styles/global.css`.
