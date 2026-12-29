<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';

	export let title: string;
	export let subtitle: string;
	export let lastUpdated: string;
	export let content: { heading: string; text: string }[];

	const sections = content.map((s) => {
		const heading = s.heading.replace(/^\d+\.\s*/, '');
		return { ...s, heading, id: heading.toLowerCase().replace(/[^a-z0-9]+/g, '-') };
	});

	let active = sections[0]?.id;
	function follow() {
		active =
			sections
				.filter((s) => {
					const el = document.getElementById(s.id);
					return el && el.getBoundingClientRect().top < window.innerHeight * 0.4;
				})
				.pop()?.id ?? sections[0]?.id;
	}
	onMount(follow);
</script>

<svelte:window on:scroll={follow} />
<Seo {title} description={subtitle} />

<div class="wrap pt-36 pb-24 md:pt-48 md:pb-32">
	<div class="enter">
		<h1 class="title">{title}</h1>
		<p class="mt-5 max-w-2xl text-xl leading-relaxed text-slate-700">{subtitle}</p>
		<p class="mt-3 text-lg text-slate-700">{lastUpdated}</p>
	</div>

	<div class="mt-14 grid gap-12 md:mt-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
		<nav aria-label="On this page" class="hidden lg:block">
			<ul class="sticky top-28 space-y-1 text-lg">
				{#each sections as section}
					<li>
						<a
							href="#{section.id}"
							aria-current={active === section.id ? 'true' : undefined}
							class="block border-l-4 py-2 pl-4 leading-snug transition-colors duration-300 hover:text-blue-700 {active ===
							section.id
								? 'border-ink font-bold'
								: 'border-slate-200 text-slate-700'}">{section.heading}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="max-w-2xl space-y-14">
			{#each sections as section}
				<section id={section.id}>
					<h2 class="text-2xl font-bold md:text-3xl">{section.heading}</h2>
					<p class="mt-4 text-xl leading-relaxed text-slate-700">{section.text}</p>
				</section>
			{/each}
		</div>
	</div>
</div>
