<script lang="ts">
	import { slide } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import { siteData } from '$lib/data';
	import { cubicOut, ms } from '$lib/motion';

	export let data;
	$: ({ programs } = data);
	const { hero } = siteData.programsPage;

	let openId: string | null = data.programs[0]?.id ?? null;
</script>

<Seo title="Programs" description={hero.subtitle} />

<section class="wrap enter pt-36 pb-12 md:pt-48 md:pb-16">
	<h1 class="title max-w-4xl">{hero.title}</h1>
	<p class="mt-5 max-w-xl text-xl leading-relaxed text-slate-700">{hero.subtitle}</p>
</section>

{#if programs.length}
	<ul class="border-b border-ink/20">
		{#each programs as program (program.id)}
			{@const open = openId === program.id}
			<li
				class="border-t border-ink/20 transition-colors duration-500 {open
					? 'bg-leaf'
					: 'hover:bg-slate-100'}"
			>
				<h2>
					<button
						type="button"
						aria-expanded={open}
						aria-controls="about-{program.id}"
						on:click={() => (openId = open ? null : program.id)}
						class="wrap flex cursor-pointer items-baseline justify-between gap-6 py-7 text-left md:py-9"
					>
						<span
							class="text-3xl leading-tight font-bold transition-transform duration-500 ease-settle md:text-5xl {open
								? 'md:translate-x-3'
								: ''}">{program.title}</span
						>
						<span class="shrink-0 text-lg font-medium">{program.duration}</span>
					</button>
				</h2>
				<div id="about-{program.id}">
					{#if open}
						<div transition:slide={{ duration: ms(450), easing: cubicOut }}>
							<div class="wrap grid gap-10 pb-12 md:pb-16 lg:grid-cols-[4fr_5fr] lg:gap-20">
								<div>
									<p class="max-w-md text-xl leading-relaxed">{program.description}</p>
									<p class="mt-5 text-lg"><strong>For:</strong> {program.audience}</p>
									<div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
										<a
											href="/apply?program={encodeURIComponent(program.title)}"
											class="btn btn-dark">Apply for this program</a
										>
										<a
											href="/programs/{program.id}"
											class="inline-flex min-h-12 items-center text-lg font-bold underline decoration-2 underline-offset-4 hover:no-underline"
										>
											Read more
										</a>
									</div>
								</div>
								{#if program.curriculum?.length}
									<div>
										<h3 class="text-xl font-bold">What you will learn</h3>
										<ul class="mt-4 text-xl md:text-2xl">
											{#each program.curriculum as topic, i}
												<li class="topic py-2.5 leading-snug" style:--i={i}>{topic}</li>
											{/each}
										</ul>
									</div>
								{/if}
							</div>
						</div>
					{/if}
				</div>
			</li>
		{/each}
	</ul>
{:else}
	<p class="wrap pb-20 text-xl">
		We could not load the programs. Please refresh the page, or
		<a href="/contact" class="link">send us a message</a>.
	</p>
{/if}

<section class="wrap grid gap-6 py-20 md:grid-cols-[1fr_auto] md:items-center md:py-28">
	<div>
		<h2 class="heading">Not sure yet?</h2>
		<p class="mt-3 max-w-xl text-xl text-slate-700">
			Try the free online lessons first. You do not need an account.
		</p>
	</div>
	<a href="/learn" class="btn justify-self-start">Browse the lessons</a>
</section>

<style>
	.topic {
		animation: rise-in 0.5s var(--ease-settle) backwards;
		animation-delay: calc(120ms + var(--i) * 45ms);
	}
	.topic + .topic {
		border-top: 1px solid rgb(15 23 42 / 0.25);
	}
</style>
