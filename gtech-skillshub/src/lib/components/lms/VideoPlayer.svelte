<script lang="ts">
	export let src: string;
	// Optional poster image to show before the video plays
	export let poster: string = '';
</script>

<div class="my-8 overflow-hidden rounded-[2rem] border border-slate-100 bg-slate-900 shadow-xl">
	<!-- svelte-ignore a11y-media-has-caption -->
	<video
		{src}
		{poster}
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
