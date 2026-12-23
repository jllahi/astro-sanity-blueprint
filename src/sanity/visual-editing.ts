const vercelEnv =
  import.meta.env.PUBLIC_VERCEL_ENV ||
  (typeof process !== "undefined" ? process.env.VERCEL_ENV : undefined);

/**
 * Gates Visual Editing overlays, Presentation tool, and draft queries.
 * Enabled only outside Vercel production and when explicitly opted in.
 */
export const visualEditingEnabled =
  import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === "true" && vercelEnv !== "production";
