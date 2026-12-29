<script lang="ts">
	import { page } from '$app/stores';
	import Seo from '$lib/components/Seo.svelte';

	$: missing = $page.status === 404;
</script>

<Seo title={missing ? 'Page not found' : 'Something went wrong'} />

<section class="wrap enter flex min-h-[80vh] flex-col justify-center pt-32 pb-24">
	<h1 class="title max-w-4xl">
		{missing ? 'We cannot find that page' : 'Something went wrong'}
	</h1>
	<p class="mt-5 max-w-xl text-xl leading-relaxed text-slate-700">
		{missing ? 'It may have moved or closed. Try one of these instead.' : $page.error?.message}
	</p>
	<div class="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 text-lg">
		<a href="/" class="btn">Go to the home page</a>
		<a href="/programs" class="link">Programs</a>
		<a href="/learn" class="link">Lessons</a>
		<a href="/opportunities" class="link">Opportunities</a>
	</div>
</section>
