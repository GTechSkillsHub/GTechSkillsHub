<script lang="ts">
	import { onMount } from 'svelte';
	import { draw } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import { cubicOut, ms } from '$lib/motion';
	import { progress } from '$lib/progress';

	export let data;

	const phases = [
		{ phase: 1, title: 'Foundations', description: 'Build good habits and digital basics.' },
		{ phase: 2, title: 'Thinking', description: 'Understand problems, then start coding.' },
		{ phase: 3, title: 'Preparation', description: 'Get ready for work and interviews.' },
		{ phase: 4, title: 'Application', description: 'Lead a team and build your own project.' }
	];

	// Progress lives in the browser, so it is only known after loading.
	let ready = false;
	onMount(() => {
		progress.load();
		ready = true;
	});

	$: total = data.modules.length;
	$: isDone = (path: string) => $progress.includes(path);
	$: count = data.modules.filter((m) => isDone(m.path)).length;
	$: next = data.modules.find((m) => !isDone(m.path));
	$: groups = phases.map((p) => {
		const modules = data.modules.filter((m) => m.phase === p.phase);
		return { ...p, modules, done: modules.filter((m) => isDone(m.path)).length };
	});
</script>

<Seo
	title="Learn"
	description="Free lessons in digital literacy, problem solving, Python and career skills."
/>

<section class="on-dark bg-ink pt-36 pb-14 text-white md:pt-48 md:pb-20">
	<div class="wrap">
		<div class="enter grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
			<div>
				<h1 class="title">
					{!next ? 'You finished every lesson' : count ? 'Continue learning' : '20 free lessons'}
				</h1>
				{#if next}
					<p class="mt-6 text-xl text-slate-300">{count ? 'Your next lesson' : 'Start here'}</p>
					<p class="mt-1 max-w-2xl text-2xl font-bold md:text-3xl">{next.title}</p>
				{:else}
					<p class="mt-6 max-w-xl text-xl text-slate-300">
						Well done. You can open any lesson again below.
					</p>
				{/if}
			</div>
			{#if next}
				<a href="/learn/{next.path}" class="btn !min-h-14 justify-self-start !px-9 !text-xl">
					{count ? 'Continue' : 'Start lesson 1'}
				</a>
			{/if}
		</div>

		<div class="mt-14">
			<div
				class="flex gap-1 md:gap-1.5"
				role="progressbar"
				aria-label="Lessons completed"
				aria-valuemin="0"
				aria-valuemax={total}
				aria-valuenow={count}
			>
				{#each data.modules as mod, i (mod.path)}
					<span
						class="h-3 flex-1 overflow-hidden rounded-full bg-white/20 {i > 0 &&
						mod.phase !== data.modules[i - 1].phase
							? 'ml-1.5 md:ml-4'
							: ''}"
					>
						<span
							class="block h-full origin-left bg-leaf transition-transform duration-500 ease-settle"
							style:transform="scaleX({isDone(mod.path) ? 1 : 0})"
							style:transition-delay="{i * 35}ms"
						></span>
					</span>
				{/each}
			</div>
			<p class="mt-4 text-lg text-slate-300">
				{count} of {total} completed. Progress is saved in this browser only.
			</p>
		</div>
	</div>
</section>

<div class="wrap py-8 md:py-14">
	{#each groups as group (group.phase)}
		<section
			class="grid gap-6 border-b border-slate-300 py-12 last:border-0 md:py-16 lg:grid-cols-[20rem_1fr] lg:gap-16"
		>
			<div class="lg:sticky lg:top-28 lg:self-start">
				<h2 class="heading">{group.title}</h2>
				<p class="mt-3 text-lg leading-relaxed text-slate-700">{group.description}</p>
				<p class="mt-3 text-lg font-bold">{group.done} of {group.modules.length} done</p>
			</div>
			<ol>
				{#each group.modules as mod (mod.path)}
					{@const done = isDone(mod.path)}
					<li>
						<a
							href="/learn/{mod.path}"
							class="group flex min-h-16 items-center gap-5 rounded-xl px-3 py-4 transition-colors hover:bg-slate-100 md:gap-6 md:px-5"
						>
							<span
								class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold transition-colors duration-300 {done
									? 'bg-leaf'
									: next?.path === mod.path && ready
										? 'bg-ink text-white'
										: 'bg-slate-200 group-hover:bg-slate-300'}"
							>
								{#if done}
									<svg
										viewBox="0 0 24 24"
										class="h-6 w-6"
										fill="none"
										role="img"
										aria-label="Completed"
									>
										<path
											in:draw={{ duration: ms(400), easing: cubicOut }}
											d="M5 12.5 10 17.5 19 7.5"
											stroke="currentColor"
											stroke-width="3"
											stroke-linecap="round"
											stroke-linejoin="round"
										/>
									</svg>
								{:else}
									{mod.number}
								{/if}
							</span>
							<span class="flex-1 text-xl leading-snug font-bold md:text-2xl">
								<span data-subject class="inline-block transition-colors group-hover:text-blue-700"
									>{mod.title}</span
								>
							</span>
							<span class="hidden shrink-0 text-lg text-slate-700 sm:block"
								>{mod.time.replace('Minutes', 'min')}</span
							>
						</a>
					</li>
				{/each}
			</ol>
		</section>
	{/each}
</div>
