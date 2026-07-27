<script lang="ts">
	import { onMount } from 'svelte';
	import { Play, Loader2, Code2, Terminal } from 'lucide-svelte';

	export let initialCode: string = "print('Hello, GTech SkillsHub!')";

	let code = initialCode;
	let output = '';
	let isLoading = true;
	let isRunning = false;

	let pyodide: any = null;

	onMount(async () => {
		const checkPyodide = setInterval(async () => {
			if (window.loadPyodide) {
				clearInterval(checkPyodide);
				try {
					pyodide = await window.loadPyodide({
						indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.25.1/full/'
					});

					// Intercept Python's stdout (print statements)
					pyodide.setStdout({ batched: (msg: string) => (output += msg + '\n') });
					pyodide.setStderr({ batched: (msg: string) => (output += msg + '\n') });

					// NEW: Teach Python to use the browser's prompt() popup for input()
					await pyodide.runPythonAsync(`
import builtins
import js

def custom_input(prompt_text=""):
    # Trigger the browser's native prompt dialog
    res = js.prompt(prompt_text)
    # If the user clicks cancel, return an empty string instead of crashing
    return res if res is not None else ""

# Override the default Python input function
builtins.input = custom_input
					`);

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
			await pyodide.runPythonAsync(code);
		} catch (err: any) {
			output += err.toString() + '\n';
		} finally {
			isRunning = false;
		}
	}
</script>

<!-- The rest of your HTML (svelte:head, editor, and terminal) remains exactly the same below this... -->
<svelte:head>
	<script src="https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.js"></script>
</svelte:head>

<div class="my-8 overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-900 shadow-xl font-sans">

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

	<div class="relative p-2">
		<textarea
			bind:value={code}
			spellcheck="false"
			class="h-48 w-full resize-y rounded-xl bg-slate-900 p-4 font-mono text-sm leading-relaxed text-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
			placeholder="Write your Python code here..."
		></textarea>
	</div>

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
