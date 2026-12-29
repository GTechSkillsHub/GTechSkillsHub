<script lang="ts">
	import { onMount } from 'svelte';
	export let src: string;
	// Optional poster image to show before the video plays
	export let poster: string = '';

	let video: HTMLVideoElement;
	let failed = false;

	// The error event can fire before hydration, so check for it here as well.
	onMount(() => {
		if (video?.error) failed = true;
	});
</script>

<!-- Hidden when the lesson video has not been uploaded yet -->
{#if !failed}
	<div class="my-8 overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-900 shadow-xl">
		<!-- svelte-ignore a11y-media-has-caption -->
		<video
			bind:this={video}
			on:error={() => (failed = true)}
			{src}
			poster={poster || undefined}
			controls
			preload="metadata"
			class="aspect-video w-full object-cover"
		>
			<p class="p-8 text-center text-slate-300">
				Your browser doesn't support HTML video.
				<a href={src} class="text-[#4ADE80] underline hover:text-[#22c55e]">Download the video</a> instead.
			</p>
		</video>
	</div>
{/if}
