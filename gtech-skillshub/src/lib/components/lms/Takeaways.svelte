<script lang="ts">
	import { reveal } from '$lib/motion';

	export let items: string[] = [];
</script>

<div class="not-prose my-12 rounded-xl bg-leaf p-7 text-ink md:p-10">
	<h3 class="text-2xl font-bold md:text-3xl">Remember this</h3>
	<ul use:reveal={{ children: true }} class="mt-4 divide-y divide-ink/25">
		{#each items as item}
			<li class="py-4 text-lg leading-relaxed md:text-xl">{item}</li>
		{/each}
	</ul>
</div>
