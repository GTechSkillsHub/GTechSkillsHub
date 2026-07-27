<script lang="ts">
	import { onMount } from 'svelte';
	import { Play, Loader2, Code2, Terminal } from 'lucide-svelte';

	// The default code injected from the MDsveX file
	export let initialCode: string = "print('Hello, GTech SkillsHub!')";

	let code = initialCode;
	let output = '';
	let isLoading = true;
	let isRunning = false;

	// We use 'any' here because Pyodide is injected globally on the window
	let pyodide: any = null;

	onMount(async () => {
		// Wait for the script to load in the <svelte:head>
		const checkPyodide = setInterval(async () => {
			if (window.loadPyodide) {
				clearInterval(checkPyodide);
				try {
					pyodide = await window.loadPyodide({
						indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/'
					});

					// Intercept Python's stdout (print statements) and pipe it to our output variable
					pyodide.setStdout({ batched: (msg: string) => (output += msg + '\n') });
					pyodide.setStderr({ batched: (msg: string) => (output += msg + '\n') });

					isLoading = false;
				} catch (err) {
					console.error("Pyodide failed to load:", err);
					output = "Error loading Python environment. Please check your connection.";
				}
			}
		}, 100);

		return () => clearInterval(checkPyodide);
	});

	async function runCode() {
		if (!pyodide || isRunning) return;

		isRunning = true;
		output = ''; // Clear previous output

		try {
			// Execute the Python code asynchronously
			await pyodide.runPythonAsync(code);
		} catch (err: any) {
			// Catch syntax errors or runtime exceptions and print them to the terminal
			output += err.toString() + '\n';
		} finally {
			isRunning = false;
		}
	}
</script>

<svelte:head>
	<!-- Load the Pyodide WebAssembly script -->
	<script src="https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js"></script>
</svelte:head>

<div class="my-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900 shadow-xl font-sans">

	<!-- Header Bar -->
	<div class="flex items-center justify-between border-b border-slate-700 bg-slate-800 px-6 py-4">
		<div class="flex items-center gap-2 text-slate-300 font-bold">
			<Code2 size={20} class="text-blue-400" />
			<span>Python Sandbox</span>
		</div>

		<button
			on:click={runCode}
			disabled={isLoading || isRunning}
			class="flex items-center gap-2 rounded-full bg-[#4ADE80] px-5 py-2 font-bold text-slate-900 transition-all hover:bg-[#22c55e] hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
		>
			{#if isLoading}
				<Loader2 size={18} class="animate-spin" />
				Loading Engine...
			{:else if isRunning}
				<Loader2 size={18} class="animate-spin" />
				Running...
			{:else}
				<Play size={18} fill="currentColor" />
				Run Code
			{/if}
		</button>
	</div>

	<!-- Code Editor Area -->
	<div class="relative p-2">
		<!-- We use a standard textarea for simplicity, styled to look like an IDE -->
		<textarea
			bind:value={code}
			spellcheck="false"
			class="h-48 w-full resize-y rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
			placeholder="Write your Python code here..."
		></textarea>
	</div>

	<!-- Terminal Output Area -->
	<div class="border-t border-slate-800 bg-black p-6">
		<div class="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest text-slate-500 uppercase">
			<Terminal size={14} />
			Terminal Output
		</div>
		<div class="min-h-[5rem] font-mono text-sm leading-relaxed text-slate-300 whitespace-pre-wrap">
			{#if output}
				{output}
			{:else}
				<span class="text-slate-700 italic">No output yet. Click 'Run Code' to execute.</span>
			{/if}
		</div>
	</div>
</div>
