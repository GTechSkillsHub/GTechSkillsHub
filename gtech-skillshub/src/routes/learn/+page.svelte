<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import { onMount } from 'svelte';
	import { progress } from '$lib/progress';
	import Reveal from '$lib/components/Reveal.svelte';
	import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-svelte';

	export let data;

	const phases = [
		{ phase: 1, title: 'Foundations', description: 'Build your digital literacy and mindset.' },
		{ phase: 2, title: 'Thinking', description: 'Learn human-centered problem solving.' },
		{ phase: 3, title: 'Preparation', description: 'Prepare for the modern workforce.' },
		{ phase: 4, title: 'Application', description: 'Apply your skills to a real-world project.' }
	];
	$: curriculum = phases.map((p) => ({
		...p,
		modules: data.modules.filter((m) => m.phase === p.phase)
	}));
	$: completed = data.modules.filter((m) => $progress.includes(m.path)).length;

	onMount(progress.load);
</script>

<Seo
	title="Learn"
	description="Free lessons in digital literacy, problem solving, Python and career skills."
/>

<div class="min-h-screen bg-slate-50 pt-32 pb-24 font-sans text-slate-900 md:pt-40">
	<div class="mx-auto max-w-7xl px-6 md:px-12">
		<!-- Dashboard Header -->
		<Reveal>
			<div class="mb-16 border-b border-slate-200 pb-12">
				<span
					class="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase"
				>
					Student Dashboard
				</span>
				<h1 class="mb-6 text-4xl leading-tight font-extrabold text-slate-900 md:text-5xl">
					Your Learning Journey
				</h1>
				<p class="max-w-2xl text-lg text-slate-600">
					Pick up where you left off. Work through the modules in order to prepare for your final
					Capstone Project.
				</p>
				<p class="mt-6 font-bold text-slate-900">
					{completed} of {data.modules.length} modules completed
				</p>
				<p class="mt-1 text-sm text-slate-500">Progress is saved in this browser only.</p>
			</div>
		</Reveal>

		<!-- Curriculum Map -->
		<div class="grid gap-12 lg:grid-cols-2">
			{#each curriculum as phase, i}
				<Reveal delay={i * 0.1}>
					<div
						class="flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-xl"
					>
						<div class="mb-8">
							<span class="mb-2 block text-sm font-bold tracking-widest text-slate-400 uppercase">
								Phase {phase.phase}
							</span>
							<h2 class="text-3xl font-bold text-slate-900">{phase.title}</h2>
							<p class="mt-2 text-slate-600">{phase.description}</p>
						</div>

						<div class="flex flex-grow flex-col gap-4">
							{#each phase.modules as mod}
								<!-- Dynamic Link to the module -->
								<a
									href="/learn/{mod.path}"
									class="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition-all hover:bg-white hover:shadow-md"
								>
									<div class="flex items-center gap-4">
										<!-- Status Icon -->
										<div
											class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm
											{$progress.includes(mod.path) ? 'bg-[#4ADE80] text-slate-900' : 'bg-blue-600 text-white'}"
										>
											{#if $progress.includes(mod.path)}
												<CheckCircle2 size={18} aria-label="Completed" />
											{:else}
												<BookOpen size={18} />
											{/if}
										</div>
										<span
											class="font-semibold text-slate-800 transition-colors group-hover:text-blue-600"
										>
											{mod.number}. {mod.title}
										</span>
									</div>

									<ArrowRight
										size={18}
										class="shrink-0 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600"
									/>
								</a>
							{/each}
						</div>
					</div>
				</Reveal>
			{/each}
		</div>
	</div>
</div>
