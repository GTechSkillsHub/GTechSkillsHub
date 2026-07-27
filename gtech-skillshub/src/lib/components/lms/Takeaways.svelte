<script lang="ts">
	import { Lightbulb, CheckCircle2 } from 'lucide-svelte';

	// The items array passed from the MDsveX file
	export let items: string[] = [];
</script>

<div class="my-10 rounded-[2rem] border border-blue-100 bg-blue-50/50 p-8 shadow-sm md:p-10">
	<div class="mb-6 flex items-center gap-4">
		<div
			class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md"
		>
			<Lightbulb size={28} />
		</div>
		<h3 class="text-2xl font-bold text-slate-900 md:text-3xl">Key Takeaways</h3>
	</div>

	<ul class="space-y-4">
		{#each items as item}
			<li class="flex items-start gap-4">
				<CheckCircle2 size={24} class="mt-1 shrink-0 text-[#4ADE80]" />
				<span class="text-lg leading-relaxed text-slate-700">{item}</span>
			</li>
		{/each}
	</ul>
</div>
