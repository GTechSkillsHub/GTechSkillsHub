<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { draw, slide } from 'svelte/transition';
	import { page } from '$app/stores';
	import Quiz from '$lib/components/lms/Quiz.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { cubicOut, ms } from '$lib/motion';
	import { progress } from '$lib/progress';
	import { quizzes } from '../../../../content/quizzes';

	export let data;

	$: ({ content: Content, meta } = data);
	$: path = `${$page.params.phase}/${$page.params.module}`;
	$: done = $progress.includes(path);
	$: index = data.modules.findIndex((m) => m.path === path);
	$: current = data.modules[index];
	$: next = data.modules[index + 1];
	$: doneCount = data.modules.filter((m) => $progress.includes(m.path)).length;

	let article: HTMLElement;
	let read = 0;
	let sections: { id: string; text: string }[] = [];
	let active = '';

	function measure() {
		if (!article) return;
		const box = article.getBoundingClientRect();
		read = Math.min(1, Math.max(0, (window.innerHeight - box.top) / box.height));
		active =
			[...sections, { id: 'quiz', text: 'Quiz' }]
				.filter((s) => {
					const el = document.getElementById(s.id);
					return el && el.getBoundingClientRect().top < window.innerHeight * 0.35;
				})
				.pop()?.id ?? '';
	}

	// Build the section guide from the headings in the lesson text.
	async function outline(_path: string) {
		await tick();
		if (!article) return;
		sections = [...article.querySelectorAll('h2')].map((h) => {
			const text = h.textContent?.trim() ?? '';
			h.id ||= text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
			return { id: h.id, text };
		});
		measure();
	}

	let mounted = false;
	onMount(() => {
		progress.load();
		mounted = true;
	});
	$: if (mounted) outline(path);
</script>

<svelte:window on:scroll={measure} on:resize={measure} />
<Seo title={meta.title} />

<div
	aria-hidden="true"
	class="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-leaf"
	style:transform="scaleX({read})"
></div>

<header class="bg-slate-100 pt-32 pb-12 md:pt-44 md:pb-16">
	<div class="wrap">
		<a href="/learn" class="link inline-flex text-lg">All lessons</a>
		<h1
			data-subject
			class="mt-6 w-fit max-w-4xl text-4xl leading-tight font-extrabold tracking-tight text-balance md:text-6xl"
		>
			{current?.title ?? meta.title}
		</h1>
		<p class="mt-5 text-lg text-slate-700 md:text-xl">
			Lesson {current?.number} of {data.modules.length}{meta.time
				? `, ${meta.time.toLowerCase()}`
				: ''}{meta.requiresPython ? ', with Python practice' : ''}
		</p>
	</div>
</header>

<div class="wrap grid gap-12 py-12 md:py-16 lg:grid-cols-[14rem_minmax(0,46rem)] lg:gap-20">
	<nav aria-label="In this lesson" class="hidden lg:block">
		<ul class="sticky top-28 space-y-1 text-lg">
			{#each [...sections, { id: 'quiz', text: 'Quiz' }] as section (section.id)}
				<li>
					<a
						href="#{section.id}"
						aria-current={active === section.id ? 'true' : undefined}
						class="block border-l-4 py-2 pl-4 leading-snug transition-colors duration-300 hover:text-blue-700 {active ===
						section.id
							? 'border-ink font-bold'
							: 'border-slate-200 text-slate-700'}">{section.text}</a
					>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="min-w-0">
		<article
			bind:this={article}
			class="prose prose-lg max-w-none prose-slate md:prose-xl prose-headings:font-bold prose-headings:tracking-tight prose-h2:text-3xl md:prose-h2:text-4xl prose-a:text-blue-700 prose-code:rounded prose-code:bg-slate-200 prose-code:px-1.5 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none"
		>
			{#key path}<svelte:component this={Content} />{/key}
		</article>

		{#if quizzes[path]}
			{#key path}<Quiz questions={quizzes[path]} />{/key}
		{/if}

		<section
			class="mt-10 rounded-xl p-7 transition-colors duration-500 md:p-10 {done
				? 'bg-leaf'
				: 'bg-slate-100'}"
		>
			<h2 class="text-2xl font-bold md:text-3xl">
				{done ? 'Lesson complete' : 'Finished this lesson?'}
			</h2>
			<p class="mt-2 text-lg" aria-live="polite">
				{done
					? `You have completed ${doneCount} of ${data.modules.length} lessons.`
					: 'Mark it as complete to track your progress in this browser.'}
			</p>
			<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
				<button
					type="button"
					aria-pressed={done}
					on:click={() => progress.toggle(path)}
					class="btn {done ? 'btn-line' : 'btn-dark'}"
				>
					{#if done}
						<svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" aria-hidden="true">
							<path
								in:draw={{ duration: ms(450), easing: cubicOut }}
								d="M5 12.5 10 17.5 19 7.5"
								stroke="currentColor"
								stroke-width="3"
								stroke-linecap="round"
								stroke-linejoin="round"
							/>
						</svg>
					{/if}
					{done ? 'Completed' : 'Mark as complete'}
				</button>
				{#if !done && next}
					<a href="/learn/{next.path}" class="link text-lg">Skip to the next lesson</a>
				{/if}
			</div>
			{#if done}
				<div transition:slide={{ duration: ms(400), easing: cubicOut }}>
					<div class="mt-8 border-t border-ink/25 pt-6">
						{#if next}
							<p class="text-lg">Next lesson</p>
							<p class="mt-1 text-2xl font-bold">{next.title}</p>
							<a href="/learn/{next.path}" class="btn btn-dark mt-5">Go to the next lesson</a>
						{:else}
							<p class="text-xl font-bold">That was the last lesson.</p>
							<a href="/learn" class="btn btn-dark mt-5">See all your progress</a>
						{/if}
					</div>
				</div>
			{/if}
		</section>
	</div>
</div>
