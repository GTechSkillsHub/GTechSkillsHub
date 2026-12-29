<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';

	/** Instructions for the future AI tutor. Not used until a real one is connected. */
	export const systemPrompt: string = '';

	const key = `gtech-notes:${$page.params.phase}/${$page.params.module}`;
	let text = '';
	let state: 'idle' | 'saving' | 'saved' | 'failed' = 'idle';
	let timer: ReturnType<typeof setTimeout>;

	onMount(() => {
		try {
			text = localStorage.getItem(key) ?? '';
			if (text) state = 'saved';
		} catch {
			// Storage is blocked: the box still works for this visit.
		}
		return () => clearTimeout(timer);
	});

	function save() {
		try {
			if (text) localStorage.setItem(key, text);
			else localStorage.removeItem(key);
			state = text ? 'saved' : 'idle';
		} catch {
			state = 'failed';
		}
	}

	function onInput() {
		state = 'saving';
		clearTimeout(timer);
		timer = setTimeout(save, 600);
	}
</script>

<svelte:window on:pagehide={() => state === 'saving' && save()} />

<div class="not-prose my-10 rounded-xl bg-slate-100 p-6 md:p-8">
	<label for="lesson-notes" class="block text-2xl font-bold">Write your answer</label>
	<p class="mt-2 text-lg leading-relaxed text-slate-700">
		The AI coach is not ready yet. Write here, then discuss it with your Habit Buddy or a mentor.
	</p>
	<textarea
		id="lesson-notes"
		bind:value={text}
		on:input={onInput}
		on:blur={() => state === 'saving' && save()}
		rows="6"
		class="input mt-5 leading-relaxed"
	></textarea>
	<div class="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-lg">
		<p aria-live="polite" class="text-slate-700">
			{state === 'saving'
				? 'Saving'
				: state === 'saved'
					? 'Saved in this browser'
					: state === 'failed'
						? 'Could not save. Copy your text before you leave.'
						: 'Saves in this browser as you write'}
		</p>
		{#if text}
			<button
				type="button"
				class="link min-h-11 cursor-pointer"
				on:click={() => {
					text = '';
					clearTimeout(timer);
					save();
				}}>Clear my answer</button
			>
		{/if}
	</div>
</div>
