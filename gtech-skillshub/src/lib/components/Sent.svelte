<script lang="ts">
	import { onMount } from 'svelte';
	import { draw, fly } from 'svelte/transition';
	import { cubicOut, ms } from '$lib/motion';

	/** Replaces a form after it has been saved. */
	export let title: string;
	export let message: string;
	export let again: string;
	export let onAgain: () => void;

	let heading: HTMLElement;
	let ready = false;
	onMount(() => {
		ready = true;
		heading.focus({ preventScroll: true });
		heading.scrollIntoView({ block: 'center', behavior: 'instant' });
	});
</script>

<div in:fly={{ y: 24, duration: ms(500), easing: cubicOut }} class="py-6">
	<svg viewBox="0 0 80 80" class="h-20 w-20" aria-hidden="true" fill="none">
		<circle cx="40" cy="40" r="38" class="fill-leaf" />
		{#if ready}
			<path
				in:draw={{ duration: ms(500), delay: ms(200), easing: cubicOut }}
				d="M23 41.5 35 53l23-26"
				stroke="#0f172a"
				stroke-width="6"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
		{/if}
	</svg>
	<h2 bind:this={heading} tabindex="-1" class="heading mt-6 outline-none">{title}</h2>
	<p class="mt-4 max-w-xl text-xl leading-relaxed text-slate-700">{message}</p>
	<div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
		<slot />
		<button type="button" class="link cursor-pointer text-lg" on:click={onAgain}>{again}</button>
	</div>
</div>
