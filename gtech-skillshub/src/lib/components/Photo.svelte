<script lang="ts">
	import { onMount } from 'svelte';
	import { ImageIcon } from 'lucide-svelte';

	/** Fills its (relative) parent. Shows a neutral panel until a real photo exists. */
	export let src: string | null | undefined = '';
	export let alt = '';

	let img: HTMLImageElement;
	let failed = false;

	// The error event can fire before hydration, so check the finished state too.
	onMount(() => {
		if (img?.complete && img.naturalWidth === 0) failed = true;
	});
</script>

{#if src && !failed}
	<img
		bind:this={img}
		{src}
		{alt}
		loading="lazy"
		on:error={() => (failed = true)}
		class="absolute inset-0 h-full w-full object-cover"
	/>
{:else}
	<div
		aria-hidden="true"
		class="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100 text-blue-300"
	>
		<ImageIcon size={40} />
	</div>
{/if}
