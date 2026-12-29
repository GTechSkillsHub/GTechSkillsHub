<script lang="ts">
	import type { Status } from '$lib/submit';

	export let status: Status = 'idle';
	export let label: string;
	export let sending = 'Sending';
	let extra = '';
	export { extra as class };
</script>

<button type="submit" disabled={status === 'sending'} class="btn {extra}">
	{#if status === 'sending'}
		{sending}
		<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
	{:else}
		{label}
	{/if}
</button>

<style>
	.dots {
		display: inline-flex;
		gap: 4px;
	}
	i {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: currentColor;
		animation: pulse 0.9s ease-in-out infinite;
	}
	i:nth-child(2) {
		animation-delay: 0.15s;
	}
	i:nth-child(3) {
		animation-delay: 0.3s;
	}
	@keyframes pulse {
		50% {
			opacity: 0.25;
		}
	}
</style>
