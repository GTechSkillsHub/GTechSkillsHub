<script lang="ts">
	import '../routes/layout.css';
	import { onNavigate } from '$app/navigation';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { reduced } from '$lib/motion';

	const titleOfLinkTo = (path: string) =>
		document.querySelector<HTMLElement>(`main a[href="${CSS.escape(path)}"] [data-subject]`) ??
		document.querySelector<HTMLElement>(`main a[data-subject][href="${CSS.escape(path)}"]`);
	const pageTitle = () => document.querySelector<HTMLElement>('h1[data-subject]');

	// Carry the chosen program, opportunity or lesson title between its list and its page.
	onNavigate((navigation) => {
		const from = navigation.from?.url.pathname;
		const to = navigation.to?.url.pathname;
		if (!document.startViewTransition || reduced() || !from || !to || from === to) return;

		return new Promise((resolve) => {
			const clicked = titleOfLinkTo(to);
			const before = clicked ?? pageTitle();
			if (before) before.style.viewTransitionName = 'subject';

			const transition = document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
				if (before) before.style.viewTransitionName = '';
				const after = clicked ? pageTitle() : titleOfLinkTo(from);
				if (!after) return;
				after.style.viewTransitionName = 'subject';
				transition.finished.finally(() => (after.style.viewTransitionName = ''));
			});
			// A skipped transition (for example, a hidden tab) is not an error.
			transition.ready.catch(() => {});
		});
	});
</script>

<a href="#main" class="btn btn-dark fixed top-2 left-2 z-[70] -translate-y-24 focus:translate-y-0">
	Skip to content
</a>

<div class="flex min-h-screen flex-col font-sans selection:bg-leaf-light selection:text-ink">
	<Navbar />

	<main id="main" tabindex="-1" class="flex-grow outline-none">
		<slot />
	</main>

	<Footer />
</div>
