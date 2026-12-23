import { defineLiveCollection } from "astro:content";

import { sanityPostsLoader } from "./sanity/live-posts";

const posts = defineLiveCollection({
  loader: sanityPostsLoader(),
});

export const collections = { posts };
