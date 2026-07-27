<script lang="ts">
	import { Clock, CheckCircle2, ArrowLeft } from 'lucide-svelte';

	// Receive the dynamically loaded SVX module from +page.ts
	export let data;

	// Capitalize 'Content' so Svelte knows it is a component to be rendered
	$: ({ content: Content, meta } = data);
</script>

<div class="min-h-screen bg-slate-50 pt-20 md:pt-24 font-sans text-slate-900">
	<!-- Header / Navigation Bar -->
	<header class="border-b border-slate-200 bg-white px-6 py-4">
		<div class="mx-auto flex max-w-4xl items-center justify-between">
			<a href="/learn" class="flex items-center gap-2 text-sm font-bold text-slate-500 transition-colors hover:text-blue-600">
				<ArrowLeft size={16} /> Back to Curriculum
			</a>
			<span class="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase">
				Phase {meta.phase || '1'}
			</span>
		</div>
	</header>

	<main class="mx-auto max-w-4xl px-6 py-12 md:px-12">
		<!-- Lesson Meta Information -->
		<div class="mb-12 border-b border-slate-200 pb-12">
			<h1 class="mb-6 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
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
						<span class="flex h-5 w-5 items-center justify-center rounded bg-blue-100 text-[10px] font-bold text-blue-600">PY</span>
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
		<article class="prose prose-slate prose-lg max-w-none prose-headings:font-bold prose-h2:text-3xl prose-a:text-blue-600 hover:prose-a:text-blue-500">
			<svelte:component this={Content} />
		</article>

		<!-- Module Completion -->
		<div class="mt-16 border-t border-slate-200 pt-12 text-center">
			<button class="inline-flex items-center gap-2 rounded-full bg-[#4ADE80] px-8 py-4 text-lg font-bold text-slate-900 shadow-lg shadow-green-900/20 transition-all hover:scale-105 hover:bg-[#22c55e]">
				<CheckCircle2 size={24} /> Mark as Complete
			</button>
			<p class="mt-4 text-sm font-medium text-slate-500">
				(This button will sync with your database once it is back online!)
			</p>
		</div>
	</main>
</div>
