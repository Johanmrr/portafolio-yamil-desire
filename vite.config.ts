import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function openGraphUrlPlugin(): Plugin {
  return {
    name: 'open-graph-url',
    transformIndexHtml(html) {
      const rawSiteUrl = process.env.SITE_URL?.trim()
      if (!rawSiteUrl) return html
      const baseUrl = rawSiteUrl.endsWith('/') ? rawSiteUrl : `${rawSiteUrl}/`
      return html.replaceAll('content="./og-cover.png"', `content="${baseUrl}og-cover.png"`)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), openGraphUrlPlugin()],
})
