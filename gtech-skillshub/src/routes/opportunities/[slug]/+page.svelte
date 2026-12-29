<script lang="ts">
	import { page } from '$app/stores';
	import Seo from '$lib/components/Seo.svelte';
	import { reveal } from '$lib/motion';
	import { daysLeft, deadlineText, isClosed } from '$lib/opportunities';

	export let data;
	$: opp = data.opportunity;
	$: closed = isClosed(opp.deadline);
	$: left = daysLeft(opp.deadline);
	$: hasLink = /^https?:\/\//.test(opp.apply_link ?? '');
	$: shareText = `${opp.title} (${opp.provider}). ${deadlineText(opp.deadline)}\n${$page.url.href}`;

	let copied: 'no' | 'yes' | 'failed' = 'no';
	async function copyLink() {
		try {
			await navigator.clipboard.writeText($page.url.href);
			copied = 'yes';
		} catch {
			copied = 'failed';
		}
		setTimeout(() => (copied = 'no'), 3000);
	}
</script>

<Seo title={opp.title} description={opp.description} />

<article class="wrap pt-32 pb-24 md:pt-44 md:pb-32">
	<a href="/opportunities" class="link inline-flex text-lg">All opportunities</a>
	<h1 data-subject class="title mt-8 w-fit max-w-5xl">{opp.title}</h1>
	<p class="mt-5 text-xl text-slate-700 md:text-2xl">{opp.category} from {opp.provider}</p>

	<div class="mt-12 grid gap-14 md:mt-16 lg:grid-cols-[1fr_24rem] lg:gap-24">
		<div class="order-2 lg:order-1">
			<p class="max-w-2xl text-xl leading-relaxed md:text-2xl md:leading-relaxed">
				{opp.full_description ?? opp.description}
			</p>

			{#if opp.eligibility?.length}
				<h2 class="heading mt-16">Who can apply</h2>
				<ul
					use:reveal={{ children: true }}
					class="mt-6 max-w-2xl divide-y divide-slate-300 text-xl"
				>
					{#each opp.eligibility as rule}
						<li class="py-4">{rule}</li>
					{/each}
				</ul>
				<p class="mt-5 max-w-2xl text-lg text-slate-700">
					If you have refugee status, ask the provider which documents they accept.
				</p>
			{/if}
		</div>

		<aside class="order-1 lg:order-2">
			<div class="rounded-xl p-7 md:p-8 lg:sticky lg:top-28 {closed ? 'bg-slate-200' : 'bg-leaf'}">
				<p class="text-3xl leading-tight font-bold">
					{#if closed}
						Closed
					{:else if left !== null}
						{left === 0 ? 'Closes today' : left === 1 ? '1 day left' : `${left} days left`}
					{:else}
						{opp.deadline ?? 'Check the deadline'}
					{/if}
				</p>
				{#if closed || left !== null}
					<p class="mt-1 text-lg">Deadline: {opp.deadline}</p>
				{/if}
				{#if opp.value}
					<p class="mt-5 text-lg">You can get</p>
					<p class="text-xl font-bold">{opp.value}</p>
				{/if}

				{#if hasLink}
					<a
						href={opp.apply_link}
						target="_blank"
						rel="noopener noreferrer"
						class="btn btn-dark mt-7 w-full"
					>
						{closed ? 'Visit the provider' : 'Go to the official site'}
					</a>
					<p class="mt-3 text-lg">Opens in a new tab. {opp.provider} makes the decision.</p>
				{:else}
					<p class="mt-7 text-lg leading-relaxed">
						We do not have a direct link yet. Search for “{opp.title}” on {opp.provider}'s official
						website.
					</p>
				{/if}
			</div>

			<div class="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2 text-lg">
				<a
					href="https://wa.me/?text={encodeURIComponent(shareText)}"
					target="_blank"
					rel="noopener noreferrer"
					class="link">Share on WhatsApp</a
				>
				<button type="button" on:click={copyLink} class="link min-h-11 cursor-pointer">
					{copied === 'yes' ? 'Link copied' : 'Copy link'}
				</button>
				<span aria-live="polite" class={copied === 'failed' ? '' : 'sr-only'}>
					{copied === 'yes'
						? 'Link copied'
						: copied === 'failed'
							? 'Could not copy. Use the address bar instead.'
							: ''}
				</span>
			</div>
		</aside>
	</div>
</article>
