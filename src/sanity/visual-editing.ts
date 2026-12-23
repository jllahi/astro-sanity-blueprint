const vercelEnv = import.meta.env.PUBLIC_VERCEL_ENV || import.meta.env.VERCEL_ENV

/**
 * Gates Visual Editing overlays, Presentation tool, and draft queries.
 * Enabled only outside Vercel production and when explicitly opted in.
 */
export const visualEditingEnabled =
  import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === 'true' && vercelEnv !== 'production'
