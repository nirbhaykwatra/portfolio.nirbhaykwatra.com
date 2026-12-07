import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { DISCIPLINES, SUMMARY_WORD_LIMIT, type Discipline } from './consts';

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

const projects = defineCollection({
	// Each project is a folder: src/content/projects/<slug>/index.mdx, with its media beside it.
	loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z
			.object({
				title: z.string(),
				tagline: z.string(),
				date: z.coerce.date(),
				disciplines: z
					.array(z.enum(Object.keys(DISCIPLINES) as [Discipline, ...Discipline[]]))
					.min(1),
				featured: z.boolean().default(false),
				draft: z.boolean().default(false),
				cover: image().optional(),
				coverAlt: z.string().optional(),

				// The "Quick Glance" box.
				glance: z.object({
					duration: z.string(),
                    detailedDuration: z.string().optional(),
					team: z.number().int().positive(),
					role: z.string().optional(),
					stackLabel: z.string().default('Tech stack'),
					stack: z.array(z.string()).min(1),
				}),

				// The recruiter summary.
				summary: z
					.object({
						overview: z.string(),
						highlights: z.array(z.string()).max(3).default([]),
					})
					.superRefine((summary, ctx) => {
						const words = countWords([summary.overview, ...summary.highlights].join(' '));
						if (words > SUMMARY_WORD_LIMIT) {
							ctx.addIssue({
								code: 'custom',
								message: `Summary is ${words} words; keep it to ${SUMMARY_WORD_LIMIT} so it reads in under 20 seconds.`,
							});
						}
					}),

				links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
			})
			.refine((data) => !data.cover || data.coverAlt, {
				message: 'Add coverAlt to describe the cover image.',
				path: ['coverAlt'],
			}),
});

export const collections = { projects };
