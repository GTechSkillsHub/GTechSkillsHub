<script lang="ts">
	import Reveal from '$lib/components/Reveal.svelte';
	import { BookOpen, CheckCircle2, Lock, ArrowRight } from 'lucide-svelte';

	// Mock Curriculum Data (Replace with Supabase data later)
	const curriculum = [
		{
			phase: 1,
			title: 'Foundations',
			description: 'Build your digital literacy and mindset.',
			modules: [
				{ id: 'module-1', title: 'Growth Mindset & Self-Awareness', status: 'completed' },
				{ id: 'module-2', title: 'Goal Setting & Time Management', status: 'available' },
				{ id: 'module-3', title: 'Communication Fundamentals', status: 'locked' }
			]
		},
		{
			phase: 2,
			title: 'Thinking',
			description: 'Learn human-centered problem solving.',
			modules: [
				{ id: 'module-5', title: 'Introduction to Problem Solving', status: 'locked' },
				{ id: 'module-9', title: 'Introduction to Programming with Python', status: 'available' }
			]
		},
		{
			phase: 3,
			title: 'Preparation',
			description: 'Prepare for the modern workforce.',
			modules: [
				{ id: 'module-10', title: 'Productivity Tools and Digital Work', status: 'locked' },
				{ id: 'module-11', title: 'Applied Python for Problem Solving', status: 'available' }
			]
		},
		{
			phase: 4,
			title: 'Application',
			description: 'Apply your skills to a real-world project.',
			modules: [
				{ id: 'module-18', title: 'Ethical Use of Artificial Intelligence', status: 'locked' },
				{ id: 'module-20', title: 'Real-World Application Project', status: 'available' }
			]
		}
	];
</script>

<div class="min-h-screen bg-slate-50 pt-32 pb-24 font-sans text-slate-900 md:pt-40">
	<div class="mx-auto max-w-7xl px-6 md:px-12">

		<!-- Dashboard Header -->
		<Reveal>
			<div class="mb-16 border-b border-slate-200 pb-12">
				<span class="mb-4 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold tracking-widest text-blue-600 uppercase">
					Student Dashboard
				</span>
				<h1 class="mb-6 text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">
					Your Learning Journey
				</h1>
				<p class="max-w-2xl text-lg text-slate-600">
					Pick up where you left off. Complete the modules in order to unlock your final Capstone Project.
				</p>
			</div>
		</Reveal>

		<!-- Curriculum Map -->
		<div class="grid gap-12 lg:grid-cols-2">
			{#each curriculum as phase, i}
				<Reveal delay={i * 0.1}>
					<div class="flex h-full flex-col rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition-all hover:shadow-xl">
						<div class="mb-8">
							<span class="mb-2 block text-sm font-bold tracking-widest text-slate-400 uppercase">
								Phase {phase.phase}
							</span>
							<h2 class="text-3xl font-bold text-slate-900">{phase.title}</h2>
							<p class="mt-2 text-slate-600">{phase.description}</p>
						</div>

						<div class="flex flex-col gap-4 flex-grow">
							{#each phase.modules as mod}
								<!-- Dynamic Link to the module -->
								<a
									href={mod.status !== 'locked' ? `/learn/phase-${phase.phase}/${mod.id}` : '#'}
									class="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 p-4 transition-all hover:bg-white hover:shadow-md {mod.status === 'locked' ? 'pointer-events-none opacity-60' : ''}"
								>
									<div class="flex items-center gap-4">
										<!-- Status Icon -->
										<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full shadow-sm
											{mod.status === 'completed' ? 'bg-[#4ADE80] text-slate-900' :
											 mod.status === 'available' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-400'}">

											{#if mod.status === 'completed'}
												<CheckCircle2 size={18} />
											{:else if mod.status === 'available'}
												<BookOpen size={18} />
											{:else}
												<Lock size={18} />
											{/if}
										</div>
										<span class="font-semibold text-slate-800 transition-colors group-hover:text-blue-600">
											{mod.title}
										</span>
									</div>

									{#if mod.status !== 'locked'}
										<ArrowRight size={18} class="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
									{/if}
								</a>
							{/each}
						</div>
					</div>
				</Reveal>
			{/each}
		</div>
	</div>
</div>
