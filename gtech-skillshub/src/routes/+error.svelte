<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/components/Button.svelte';
	import Seo from '$lib/components/Seo.svelte';

	$: missing = $page.status === 404;
</script>

<Seo title={missing ? 'Page not found' : 'Something went wrong'} />

<div class="flex min-h-[80vh] items-center justify-center bg-slate-50 px-6 pt-32 pb-24">
	<div class="text-center">
		<p class="mb-4 text-sm font-bold tracking-widest text-blue-600 uppercase">
			Error {$page.status}
		</p>
		<h1 class="mb-4 text-4xl font-bold text-slate-900">
			{missing ? 'We could not find that page' : 'Something went wrong'}
		</h1>
		<p class="mb-8 text-lg text-slate-600">
			{missing ? 'It may have moved or closed.' : $page.error?.message}
		</p>
		<Button href="/">Back to Home</Button>
	</div>
</div>
