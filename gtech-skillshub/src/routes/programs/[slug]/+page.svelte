<script lang="ts">
	import { onMount } from 'svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { reduced, reveal } from '$lib/motion';

	export let data;
	$: ({ program } = data);
	$: topics = (program.curriculum ?? []) as string[];

	let path: HTMLElement;
	let filled = 1; // the finished state, also shown without JavaScript

	// The line follows the reader: it reaches a topic as that topic reaches mid-screen.
	function follow() {
		if (!path || reduced()) return;
		const box = path.getBoundingClientRect();
		filled = Math.min(1, Math.max(0, (window.innerHeight * 0.62 - box.top) / box.height));
	}
	onMount(follow);
</script>

<svelte:window on:scroll={follow} on:resize={follow} />
<Seo title={program.title} description={program.description} />

<article>
	<header class="bg-leaf pt-32 pb-14 md:pt-44 md:pb-20">
		<div class="wrap">
			<a
				href="/programs"
				class="inline-flex min-h-11 items-center text-lg font-bold underline decoration-2 underline-offset-4 hover:no-underline"
				>All programs</a
			>
			<h1 data-subject class="title mt-6 w-fit max-w-5xl">{program.title}</h1>
			{#if program.subtitle}
				<p class="mt-5 max-w-2xl text-xl leading-relaxed md:text-2xl">{program.subtitle}</p>
			{/if}
		</div>
	</header>

	<div class="wrap grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_20rem] lg:gap-24">
		<div>
			<p class="max-w-2xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
				{program.full_description ?? program.description}
			</p>

			{#if topics.length}
				<h2 class="heading mt-16 md:mt-24">What you will learn</h2>
				<div bind:this={path} class="relative mt-10">
					<ol>
						{#each topics as topic, i}
							{@const reached = filled * (topics.length - 1) >= i - 0.05}
							{@const line = Math.min(1, Math.max(0, filled * (topics.length - 1) - i))}
							<li class="relative pb-10 pl-12 last:pb-0 md:pb-14 md:pl-16">
								{#if i < topics.length - 1}
									<span
										aria-hidden="true"
										class="absolute top-4 -bottom-1 left-[11px] w-0.5 bg-slate-300 md:top-5 md:-bottom-2"
									>
										<span class="block h-full origin-top bg-ink" style:transform="scaleY({line})"
										></span>
									</span>
								{/if}
								<span
									aria-hidden="true"
									class="absolute top-1 left-0 h-6 w-6 rounded-full border-2 transition-all duration-300 md:top-2 {reached
										? 'scale-100 border-ink bg-leaf'
										: 'scale-75 border-slate-400 bg-white'}"
								></span>
								<span class="text-2xl leading-snug font-bold md:text-3xl">{topic}</span>
							</li>
						{/each}
					</ol>
				</div>
			{/if}

			{#if program.outcomes?.length}
				<div use:reveal class="mt-20 rounded-xl bg-slate-100 p-7 md:mt-28 md:p-10">
					<h2 class="text-2xl font-bold md:text-3xl">By the end</h2>
					<p class="mt-4 text-xl leading-relaxed">
						You will have worked on: {program.outcomes.join(', ')}.
					</p>
				</div>
			{/if}
		</div>

		<aside class="order-first lg:order-none">
			<div class="lg:sticky lg:top-28">
				<dl class="grid grid-cols-2 gap-x-6 gap-y-5 text-lg lg:grid-cols-1">
					<div>
						<dt class="text-slate-700">Length</dt>
						<dd class="text-xl font-bold">{program.duration}</dd>
					</div>
					<div>
						<dt class="text-slate-700">Cost</dt>
						<dd class="text-xl font-bold">Free</dd>
					</div>
					<div class="col-span-2 lg:col-span-1">
						<dt class="text-slate-700">For</dt>
						<dd class="text-xl font-bold">{program.audience}</dd>
					</div>
				</dl>
				<a
					href="/apply?program={encodeURIComponent(program.title)}"
					class="btn btn-dark mt-8 w-full sm:w-auto lg:w-full">Apply for this program</a
				>
				<p class="mt-4">
					<a href="/learn" class="link inline-flex text-lg">Try a free lesson first</a>
				</p>
			</div>
		</aside>
	</div>
</article>
