<script lang="ts">
	import Quiz from '$lib/components/lms/Quiz.svelte';
	import { quizzes } from '../../../../content/quizzes';
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { progress } from '$lib/progress';
	import { Clock, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-svelte';

	// Receive the dynamically loaded SVX module from +page.ts
	export let data;

	// Capitalize 'Content' so Svelte knows it is a component to be rendered
	$: ({ content: Content, meta } = data);
	$: path = `${$page.params.phase}/${$page.params.module}`;
	$: done = $progress.includes(path);
	$: next = data.modules[data.modules.findIndex((m) => m.path === path) + 1];

	onMount(progress.load);
</script>

<Seo title={meta.title} />

<div class="min-h-screen bg-slate-50 pt-20 font-sans text-slate-900 md:pt-24">
	<!-- Header / Navigation Bar -->
	<header class="border-b border-slate-200 bg-white px-6 py-4">
		<div class="mx-auto flex max-w-4xl items-center justify-between">
			<a
				href="/learn"
				class="flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-blue-600"
			>
				<ArrowLeft size={16} /> Back to Curriculum
			</a>
			<span
				class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase"
			>
				Phase {meta.phase || '1'}
			</span>
		</div>
	</header>

	<div class="mx-auto max-w-4xl px-6 py-12 md:px-12">
		<!-- Lesson Meta Information -->
		<div class="mb-12 border-b border-slate-200 pb-12">
			<h1 class="mb-6 text-4xl leading-tight font-extrabold text-slate-900 md:text-5xl">
				{meta.title}
			</h1>

			<div class="flex flex-wrap items-center gap-6">
				{#if meta.time}
					<div class="flex items-center gap-2 text-slate-600">
						<Clock size={18} />
						<span class="font-medium">{meta.time}</span>
					</div>
				{/if}
				{#if meta.requiresPython}
					<div class="flex items-center gap-2 text-slate-600">
						<span
							class="flex h-5 w-5 items-center justify-center rounded bg-blue-100 text-[10px] font-bold text-blue-600"
							>PY</span
						>
						<span class="font-medium">Python Sandbox Active</span>
					</div>
				{/if}
			</div>
		</div>

		<!--
			MDsveX Magic Happens Here!
			We inject standard Tailwind Typography (prose) to style the raw markdown,
			and render the dynamic Content component directly.
		-->
		<article
			class="prose prose-lg max-w-none prose-slate prose-headings:font-bold prose-h2:text-3xl prose-a:text-blue-600 hover:prose-a:text-blue-500"
		>
			{#key path}<svelte:component this={Content} />{/key}
		</article>

		{#if quizzes[path]}
			{#key path}<Quiz questions={quizzes[path]} />{/key}
		{/if}

		<!-- Module Completion -->
		<div class="mt-16 border-t border-slate-200 pt-12 text-center">
			<div class="flex flex-wrap items-center justify-center gap-4">
				<button
					on:click={() => progress.toggle(path)}
					aria-pressed={done}
					class="inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-bold text-slate-900 transition-all {done
						? 'border border-slate-200 bg-white hover:bg-slate-100'
						: 'bg-[#4ADE80] shadow-lg shadow-green-900/20 hover:scale-105 hover:bg-[#22c55e]'}"
				>
					<CheckCircle2 size={24} class={done ? 'text-green-500' : ''} />
					{done ? 'Completed' : 'Mark as Complete'}
				</button>
				{#if next}
					<a
						href="/learn/{next.path}"
						class="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-blue-700"
					>
						Next Module <ArrowRight size={20} />
					</a>
				{/if}
			</div>
			<p class="mt-4 text-sm font-medium text-slate-500">Progress is saved in this browser only.</p>
		</div>
	</div>
</div>
