<script lang="ts">
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import { siteData } from '$lib/data';
	import { cubicOut, ms } from '$lib/motion';
	import { daysLeft, deadlineText, isClosed } from '$lib/opportunities';

	export let data;
	const { hero } = siteData.opportunitiesPage;

	let category = 'All';
	let showClosed = false;

	$: all = data.opportunities.map((o) => ({
		...o,
		closed: isClosed(o.deadline),
		left: daysLeft(o.deadline)
	}));
	$: closedCount = all.filter((o) => o.closed).length;
	$: pool = all.filter((o) => showClosed || !o.closed);
	$: categories = ['All', ...new Set(pool.map((o) => o.category as string))];
	$: if (!categories.includes(category)) category = 'All';
	// Closing soonest first, then those without a date, then closed ones.
	$: shown = pool
		.filter((o) => category === 'All' || o.category === category)
		.sort((a, b) => Number(a.closed) - Number(b.closed) || (a.left ?? 9999) - (b.left ?? 9999));
</script>

<Seo title="Opportunities" description={hero.subtitle} />

<section class="wrap enter pt-36 pb-12 md:pt-48">
	<h1 class="title max-w-4xl">{hero.title}</h1>
	<p class="mt-5 max-w-xl text-xl leading-relaxed text-slate-700">{hero.subtitle}</p>
</section>

{#if all.length}
	<section class="wrap pb-24 md:pb-32">
		<div class="flex flex-wrap items-center gap-x-8 gap-y-5 border-b-2 border-ink pb-6">
			<fieldset class="flex flex-wrap gap-2">
				<legend class="sr-only">Type of opportunity</legend>
				{#each categories as name (name)}
					<label
						class="choice !min-h-11 !rounded-full !py-1.5"
						animate:flip={{ duration: ms(300) }}
					>
						<input
							type="radio"
							name="category"
							value={name}
							bind:group={category}
							class="sr-only"
						/>
						{name}
					</label>
				{/each}
			</fieldset>
			{#if closedCount}
				<label class="flex min-h-11 cursor-pointer items-center gap-3 text-lg">
					<input
						type="checkbox"
						bind:checked={showClosed}
						class="h-6 w-6 rounded border-slate-500 text-blue-700"
					/>
					Show closed ({closedCount})
				</label>
			{/if}
			<p aria-live="polite" class="text-lg text-slate-700 lg:ml-auto">
				{shown.length === 1 ? '1 opportunity' : `${shown.length} opportunities`}
			</p>
		</div>

		<ul>
			{#each shown as opp (opp.id)}
				<li
					animate:flip={{ duration: ms(450), easing: cubicOut }}
					in:fade={{ duration: ms(300), delay: ms(120) }}
					out:fade={{ duration: ms(120) }}
					class="border-b border-slate-300 bg-white"
				>
					<a
						href="/opportunities/{opp.id}"
						class="group grid gap-x-12 gap-y-3 py-8 md:grid-cols-[1fr_16rem] md:py-10"
					>
						<div>
							<h2
								class="text-2xl leading-tight font-bold md:text-4xl {opp.closed
									? 'text-slate-600'
									: ''}"
							>
								<span data-subject class="inline-block transition-colors group-hover:text-blue-700"
									>{opp.title}</span
								>
							</h2>
							<p class="mt-3 max-w-2xl text-lg leading-relaxed text-slate-700">{opp.description}</p>
						</div>
						<div class="text-lg md:pt-1">
							<p class="font-bold">{opp.value}</p>
							<p class="text-slate-700">{opp.category}, {opp.provider}</p>
							<p class="mt-2 {opp.closed ? 'text-red-800' : 'text-green-900'} font-bold">
								{#if opp.closed}
									Closed {opp.deadline}
								{:else if opp.left !== null && opp.left <= 30}
									{opp.left === 0 ? 'Closes today' : `${opp.left} days left`}
								{:else}
									{deadlineText(opp.deadline)}
								{/if}
							</p>
						</div>
					</a>
				</li>
			{:else}
				<li class="py-14 text-xl">Nothing is open right now. Please check again soon.</li>
			{/each}
		</ul>
	</section>
{:else}
	<p class="wrap pb-24 text-xl">
		There are no opportunities to show right now. Please check again soon.
	</p>
{/if}

<section class="bg-slate-100">
	<div class="wrap grid gap-6 py-16 md:grid-cols-[1fr_auto] md:items-center md:py-20">
		<div>
			<h2 class="heading">Prepare before you apply</h2>
			<p class="mt-3 max-w-xl text-xl text-slate-700">
				Our free lessons cover your CV, your personal pitch and interviews.
			</p>
		</div>
		<a href="/learn/phase-3/module-13" class="btn justify-self-start">Start with your CV</a>
	</div>
</section>
