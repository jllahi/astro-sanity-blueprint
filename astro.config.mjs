import { existsSync, realpathSync } from 'node:fs'
import process from 'node:process'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import vercel from '@astrojs/vercel'
import sanity from '@sanity/astro'
import tailwindcss from '@tailwindcss/vite'
import { imageService } from '@unpic/astro/service'
import metaTags from 'astro-meta-tags'
import robotsTxt from 'astro-robots-txt'
import { defineConfig } from 'astro/config'
import { previewRoutes } from './integrations/preview-routes.mjs'

const vercelEnv = process.env.VERCEL_ENV ?? ''
const isProduction = vercelEnv === 'production'
const sanityDataset =
  process.env.PUBLIC_SANITY_DATASET ||
  process.env.SANITY_STUDIO_DATASET ||
  process.env.SANITY_API_DATASET ||
  (isProduction || vercelEnv === 'preview' ? 'production' : 'development')

const visualEditingIsland = new URL(
  './node_modules/@sanity/astro/dist/visual-editing/visual-editing-component.tsx',
  import.meta.url
)
// import { loadEnv } from 'vite'

// Loading environment variables from .env files
// https://docs.astro.build/en/guides/configuring-astro/#environment-variables

// const {
//   PUBLIC_SANITY_STUDIO_PROJECT_ID,
//   PUBLIC_SANITY_STUDIO_DATASET,
//   PUBLIC_SANITY_PROJECT_ID,
//   PUBLIC_SANITY_DATASET,
// } = loadEnv(import.meta.env.MODE, process.cwd(), '')

// Different environments use different variables
// const projectId = PUBLIC_SANITY_STUDIO_PROJECT_ID || PUBLIC_SANITY_PROJECT_ID
// const dataset = PUBLIC_SANITY_STUDIO_DATASET || PUBLIC_SANITY_DATASET

// Change this depending on your hosting provider (Vercel, Netlify etc)
// https://docs.astro.build/en/guides/server-side-rendering/#adding-an-adapter

// https://astro.build/config
export default defineConfig({
  site: 'https://astro-sanity-blueprint.vercel.app',
  trailingSlash: 'never',

  output: 'static',
  adapter: vercel(),

  image: {
    service: imageService(),
  },
  integrations: [
    previewRoutes(),
    react(),
    sanity({
      projectId: '3q0ng9ao',
      dataset: sanityDataset,
      useCdn: true, // `false` if you want to ensure fresh data
      apiVersion: '2025-08-10', // Set to date of setup to use the latest API version
      studioBasePath: '/studio',
      ...(!isProduction
        ? {
            stega: {
              studioUrl: '/studio',
            },
          }
        : {}),
    }),
    metaTags(),
    sitemap({
      filter: (page) => !new URL(page).pathname.startsWith('/studio'),
    }),
    robotsTxt({
      policy: [
        {
          userAgent: '*',
          allow: ['/'],
          disallow: ['/studio'],
          crawlDelay: 15,
        },
      ],
    }),
  ],
  vite: {
    define: {
      'import.meta.env.PUBLIC_VERCEL_ENV': JSON.stringify(vercelEnv),
    },
    plugins: [tailwindcss()],
    optimizeDeps: {
      entries: [
        'src/**/*.{jsx,tsx,vue,svelte,html}',
        ...(existsSync(visualEditingIsland) ? [realpathSync(visualEditingIsland)] : []),
      ],
    },
    // optimizeDeps: {
    //   exclude: ['date-fns', '@sanity/icons', 'lightningcss', 'fsevents', '@sanity/astro', 'sanity', 'sanity/structure'],
    // },
  },
})
