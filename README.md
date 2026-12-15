# Portafolio — Yamil Desire Avila

Portafolio web interactivo de **Yamil Desire Avila** (Diseño Gráfico, Multimedia e Ilustración Digital).

## Desarrollo local

```bash
pnpm install
pnpm run dev
```

## Compilar y verificar

```bash
pnpm run lint
pnpm run build
```

## Publicación automática (GitHub Pages)

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) compila y publica `dist/` automáticamente en cada `push` a `main` y resuelve la URL absoluta de `og-cover.png` según la cuenta de GitHub Pages donde esté alojado el repositorio.
