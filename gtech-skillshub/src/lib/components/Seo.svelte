<script lang="ts">
	import { siteData } from '$lib/data';

	export let title = '';
	export let description = siteData.general.tagline;

	$: fullTitle = title ? `${title} | ${siteData.general.name}` : siteData.general.name;
</script>

<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	<meta property="og:site_name" content={siteData.general.name} />
	<meta property="og:title" content={fullTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
</svelte:head>
