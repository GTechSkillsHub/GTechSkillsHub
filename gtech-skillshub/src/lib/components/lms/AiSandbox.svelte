<script lang="ts">
	import { tick } from 'svelte';
	import { Bot, Send, Sparkles, Loader2 } from 'lucide-svelte';

	// The instructions passed from the MDsveX file to guide the AI's persona
	export let systemPrompt: string = "You are a helpful tutor.";

	// Define the shape of our chat messages
	type Message = {
		role: 'user' | 'assistant';
		content: string;
	};

	// Start with a welcoming message from the AI
	let messages: Message[] = [
		{ role: 'assistant', content: 'Hello! I am your AI learning assistant. How can I help you apply this module today?' }
	];

	let inputValue = '';
	let isTyping = false;
	let chatContainer: HTMLElement;

	// Function to handle auto-scrolling to the newest message
	async function scrollToBottom() {
		await tick(); // Wait for Svelte to update the DOM
		if (chatContainer) {
			chatContainer.scrollTop = chatContainer.scrollHeight;
		}
	}

	async function sendMessage() {
		if (!inputValue.trim() || isTyping) return;

		// 1. Add the user's message to the chat
		const userMessage = inputValue.trim();
		messages = [...messages, { role: 'user', content: userMessage }];
		inputValue = '';
		isTyping = true;
		scrollToBottom();

		// 2. MOCK THE BACKEND DELAY (Simulating an API call)
		setTimeout(() => {
			const mockResponse = "This is a simulated response. Once the backend is connected, I will use your system prompt: '" + systemPrompt.substring(0, 50) + "...' to give you a real answer!";

			messages = [...messages, { role: 'assistant', content: mockResponse }];
			isTyping = false;
			scrollToBottom();
		}, 1500); // 1.5 second delay
	}

	// Allow sending message with the Enter key
	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	}
</script>

<div class="my-8 flex h-[500px] flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl font-sans text-slate-900">

	<!-- Header -->
	<div class="flex items-center gap-3 bg-slate-900 px-6 py-4 text-white">
		<div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-md">
			<Bot size={20} />
		</div>
		<div>
			<h3 class="font-bold tracking-wide">AI Sandbox</h3>
			<p class="text-xs text-slate-400 flex items-center gap-1">
				<Sparkles size={10} /> Safe Exploratory Learning
			</p>
		</div>
	</div>

	<!-- Chat History Area -->
	<div
		bind:this={chatContainer}
		class="flex-grow overflow-y-auto bg-slate-50 p-6 scroll-smooth"
	>
		<div class="flex flex-col gap-4">
			{#each messages as msg}
				{#if msg.role === 'user'}
					<!-- User Bubble -->
					<div class="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-blue-600 px-5 py-3 text-white shadow-sm md:max-w-[75%]">
						<p class="leading-relaxed">{msg.content}</p>
					</div>
				{:else}
					<!-- Assistant Bubble -->
					<div class="mr-auto max-w-[85%] rounded-2xl rounded-tl-sm border border-slate-100 bg-white px-5 py-3 text-slate-700 shadow-sm md:max-w-[75%]">
						<p class="leading-relaxed">{msg.content}</p>
					</div>
				{/if}
			{/each}

			<!-- Typing Indicator -->
			{#if isTyping}
				<div class="mr-auto flex max-w-[85%] items-center gap-2 rounded-2xl rounded-tl-sm border border-slate-100 bg-white px-5 py-4 text-slate-400 shadow-sm">
					<Loader2 size={16} class="animate-spin" />
					<span class="text-sm font-medium italic">Tutor is thinking...</span>
				</div>
			{/if}
		</div>
	</div>

	<!-- Input Area -->
	<div class="border-t border-slate-100 bg-white p-4">
		<div class="flex items-end gap-3 rounded-2xl bg-slate-100 p-2 focus-within:ring-2 focus-within:ring-blue-500/50">
			<textarea
				bind:value={inputValue}
				on:keydown={handleKeydown}
				placeholder="Type your message here..."
				class="max-h-32 min-h-[44px] w-full resize-none bg-transparent px-3 py-2.5 font-medium text-slate-700 focus:outline-none"
				rows="1"
			></textarea>

			<button
				on:click={sendMessage}
				disabled={!inputValue.trim() || isTyping}
				class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4ADE80] text-slate-900 transition-all hover:scale-105 hover:bg-[#22c55e] disabled:pointer-events-none disabled:opacity-50"
			>
				<Send size={18} class="ml-1" />
			</button>
		</div>
		<p class="mt-2 text-center text-[10px] font-bold tracking-widest text-slate-400 uppercase">
			AI can make mistakes. Always verify information.
		</p>
	</div>
</div>
