import type { LiveLoader } from "astro/loaders";

import { loadQuery } from "./load-query";
import { queryAllPosts, queryPostBySlug } from "./queries/post.groq";
import type { QueryAllPostsResult, QueryPostBySlugResult } from "./types";

type Post = NonNullable<QueryPostBySlugResult>;

export function sanityPostsLoader(): LiveLoader<Post, { id: string }> {
  return {
    name: "sanity-posts",
    async loadCollection() {
      const { data } = await loadQuery<QueryAllPostsResult>({
        query: queryAllPosts,
      });

      return {
        entries: (data ?? []).map((post) => ({
          id: post.slug.current,
          data: post as unknown as Post,
        })),
      };
    },
    async loadEntry({ filter }) {
      const { data } = await loadQuery<QueryPostBySlugResult>({
        query: queryPostBySlug,
        params: { slug: filter.id },
      });

      if (!data) return undefined;

      return {
        id: data.slug.current,
        data,
      };
    },
  };
}
