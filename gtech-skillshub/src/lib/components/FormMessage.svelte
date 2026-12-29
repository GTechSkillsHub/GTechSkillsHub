<script lang="ts">
	import { slide } from 'svelte/transition';
	import { ms } from '$lib/motion';
	import type { Status } from '$lib/submit';

	export let status: Status;
	export let message = '';
</script>

<!-- Always in the page, so screen readers announce changes -->
<div aria-live="polite">
	{#if message && (status === 'error' || status === 'sent')}
		<p
			transition:slide={{ duration: ms(250) }}
			class="rounded-lg p-4 text-lg font-medium {status === 'error'
				? 'bg-red-100 text-red-900'
				: 'bg-green-100 text-green-950'}"
		>
			{message}
		</p>
	{/if}
</div>
