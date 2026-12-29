<script lang="ts">
	import LegalPage from '$lib/components/LegalPage.svelte';
	import { siteData } from '$lib/data';
</script>

<LegalPage {...siteData.legal.privacy} />
