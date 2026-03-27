// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://dllewellyn.github.io',
	base: '/jules-manager-extension',
	integrations: [
		starlight({
			title: 'Jules Manager Extension',
			social: [
				{
					icon: 'github',
					label: 'GitHub',
					href: 'https://github.com/dllewellyn/jules-manager-extension',
				},
			],
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Introduction', slug: 'introduction' },
						{ label: 'Quickstart', slug: 'quickstart' },
					],
				},
				{
					label: 'Core Concepts',
					items: [
						{ label: 'Unblocking Agents', slug: 'guides/unblocking' },
						{ label: 'Review & Approval', slug: 'guides/review-approval' },
						{ label: 'Ensuring Closure', slug: 'guides/ensuring-closure' },
					],
				},
				{
					label: 'Developer Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],
});
