<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';
	import { cubicOut, ms } from '$lib/motion';
	import { explainError, getPython, runPython } from '$lib/python';

	export let initialCode: string;
	export let id = 'python-code';
	export let rows = 5;

	let code = initialCode;
	let lines: { text: string; error?: boolean }[] = [];
	let status: 'idle' | 'loading' | 'running' = 'idle';
	let loaded = false;
	let ran = false;
	let mac = false;

	onMount(() => {
		mac = /Mac|iPhone|iPad/.test(navigator.userAgent);
	});

	const add = (text: string, error = false) => (lines = [...lines, { text, error }]);

	async function run() {
		if (status !== 'idle') return;
		lines = [];
		ran = false;
		let python;
		try {
			status = loaded ? 'running' : 'loading';
			python = await getPython();
			loaded = true;
		} catch {
			add(
				'Python could not be downloaded. Check your connection, then press Run code again.',
				true
			);
			status = 'idle';
			return;
		}
		status = 'running';
		try {
			await runPython(python, code, (line) => add(line));
			if (!lines.length) add('Your code ran, but it did not print anything.');
		} catch (err) {
			add(explainError(err), true);
		} finally {
			status = 'idle';
			ran = true;
		}
	}

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
			event.preventDefault();
			run();
		}
	}
</script>

<div class="on-dark overflow-hidden rounded-xl bg-[#1e293b] text-left text-white">
	<label for={id} class="sr-only">Python code</label>
	<textarea
		{id}
		bind:value={code}
		on:keydown={onKeydown}
		{rows}
		wrap="off"
		spellcheck="false"
		autocapitalize="off"
		autocomplete="off"
		class="block w-full resize-y overflow-x-auto border-0 bg-transparent p-5 font-mono text-base leading-relaxed text-slate-100 focus:ring-2 focus:ring-leaf focus:outline-none focus:ring-inset md:p-7"
	></textarea>

	<div class="flex flex-wrap items-center gap-x-5 gap-y-3 px-5 pb-5 md:px-7">
		<button type="button" on:click={run} disabled={status !== 'idle'} class="btn">
			{status === 'loading' ? 'Loading Python' : status === 'running' ? 'Running' : 'Run code'}
		</button>
		{#if code !== initialCode}
			<button
				type="button"
				on:click={() => {
					code = initialCode;
					lines = [];
				}}
				class="min-h-11 cursor-pointer text-lg font-bold underline decoration-2 underline-offset-4 hover:text-leaf"
				>Reset</button
			>
		{/if}
		<p class="text-base text-slate-300">
			{#if !loaded}
				The first run downloads Python, so it uses more data.
			{:else}
				<span class="hidden md:inline">Or press {mac ? '⌘' : 'Ctrl'} + Enter</span>
			{/if}
		</p>
	</div>

	<div class="relative min-h-36 bg-black/30 p-5 md:px-7" aria-busy={status !== 'idle'}>
		{#if status === 'loading'}
			<span class="loading absolute inset-x-0 top-0 h-1 bg-leaf" aria-hidden="true"></span>
		{/if}
		<div role="log" aria-label="Result" class="font-mono text-base leading-relaxed">
			{#each lines as line, i (i)}
				<p
					in:fly={{ y: 8, duration: ms(260), delay: ms(Math.min(i * 70, 500)), easing: cubicOut }}
					class="min-h-[1.6em] whitespace-pre-wrap {line.error
						? 'text-amber-200'
						: 'text-leaf-light'}"
				>
					{line.text}
				</p>
			{/each}
		</div>
		{#if !lines.length && !ran}
			<p class="text-lg text-slate-300">
				{status === 'loading'
					? 'This can take a moment the first time.'
					: 'Your result appears here.'}
			</p>
		{/if}
	</div>
</div>

<style>
	.loading {
		transform-origin: left;
		animation: load 1.4s ease-in-out infinite;
	}
	@keyframes load {
		0% {
			transform: scaleX(0);
		}
		60% {
			transform: scaleX(1);
			opacity: 1;
		}
		100% {
			transform: scaleX(1);
			opacity: 0;
		}
	}
</style>
