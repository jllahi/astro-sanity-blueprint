import { defineQuery } from "groq";

// Groq queries

export const queryAllPosts =
  defineQuery(`*[_type == "post" && defined(slug.current)] | order(_createdAt desc) {
			...,
			'lqip': coverImage.asset->metadata.lqip,
			coverImage {
				...,
				asset->{
					...,
					metadata
				}
			},
			content[]{
				...,
				image{
					...,
					asset->{
						...,
						metadata
					}
				}
			},
		}`);

export const querySlugsAllPosts =
  defineQuery(`*[_type == "post" && defined(slug.current)] | order(_createdAt desc) {
			title,
			slug
		}`);

export const queryPostBySlug = defineQuery(`*[_type == "post" && slug.current == $slug][0] {
			...,
			'lqip': coverImage.asset->metadata.lqip,
			coverImage {
				...,
				asset->{
					...,
					metadata
				}
			},
			content[]{
				...,
				image{
					...,
					asset->{
						...,
						metadata
					}
				}
			},
		}`);
