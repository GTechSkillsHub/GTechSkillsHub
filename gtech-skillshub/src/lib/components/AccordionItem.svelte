<script lang="ts">
	import { slide } from 'svelte/transition';
	import { cubicOut, ms } from '$lib/motion';

	export let question = '';
	let isOpen = false;
	const id = `answer-${question.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
</script>

<div class="border-b border-slate-300">
	<h3>
		<button
			type="button"
			class="group flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
			aria-expanded={isOpen}
			aria-controls={id}
			on:click={() => (isOpen = !isOpen)}
		>
			<span class="text-xl font-bold transition-colors group-hover:text-blue-700 md:text-2xl">
				{question}
			</span>
			<span aria-hidden="true" class="relative h-5 w-5 shrink-0">
				<span class="absolute top-[9px] h-0.5 w-5 bg-ink"></span>
				<span
					class="absolute top-[9px] h-0.5 w-5 bg-ink transition-transform duration-300 {isOpen
						? 'rotate-0'
						: 'rotate-90'}"
				></span>
			</span>
		</button>
	</h3>
	<div {id}>
		{#if isOpen}
			<div transition:slide={{ duration: ms(300), easing: cubicOut }}>
				<p class="max-w-prose pb-7 text-lg leading-relaxed text-slate-700"><slot /></p>
			</div>
		{/if}
	</div>
</div>
