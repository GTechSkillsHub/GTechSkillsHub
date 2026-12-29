<script lang="ts">
	import { tick } from 'svelte';
	import { crossfade, fade, fly } from 'svelte/transition';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import { siteData } from '$lib/data';
	import { cubicOut, ms } from '$lib/motion';

	const links = [
		{ href: '/programs', label: 'Programs' },
		{ href: '/learn', label: 'Learn' },
		{ href: '/opportunities', label: 'Opportunities' },
		{ href: '/about', label: 'About' },
		{ href: '/contact', label: 'Contact' }
	];

	let open = false;
	let hidden = false;
	let lastY = 0;
	let toggle: HTMLButtonElement;
	let menu: HTMLElement;

	$: path = $page.url.pathname;
	$: isCurrent = (href: string) => path === href || path.startsWith(href + '/');

	const [send, receive] = crossfade({ duration: () => ms(350), easing: cubicOut });

	// Step aside while people read down the page, and return as soon as they scroll up.
	function onScroll() {
		const y = Math.max(0, window.scrollY);
		if (Math.abs(y - lastY) < 8) return;
		hidden = y > lastY && y > 240 && !open;
		lastY = y;
	}

	async function setOpen(value: boolean) {
		open = value;
		document.documentElement.style.overflow = open ? 'hidden' : '';
		document.querySelectorAll<HTMLElement>('main, footer').forEach((el) => (el.inert = open));
		await tick();
		if (open) menu?.querySelector('a')?.focus();
	}

	afterNavigate(() => {
		if (open) setOpen(false);
		hidden = false;
		lastY = window.scrollY;
	});

	function onKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && open) {
			setOpen(false);
			toggle.focus();
		}
	}
</script>

<svelte:window on:scroll={onScroll} on:keydown={onKeydown} />

<header
	class="on-dark pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-300 focus-within:translate-y-0 md:pt-6 {hidden
		? '-translate-y-28'
		: ''}"
	style:view-transition-name="menu"
>
	<nav
		aria-label="Main"
		class="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between rounded-full bg-ink py-2 pr-2 pl-6 text-white"
	>
		<a href="/" class="text-xl font-extrabold tracking-tight whitespace-nowrap">
			{siteData.general.name}
		</a>

		<ul class="hidden items-center gap-1 lg:flex">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						aria-current={isCurrent(link.href) ? 'page' : undefined}
						class="relative inline-flex min-h-11 items-center px-4 font-medium transition-colors hover:text-leaf"
					>
						{link.label}
						{#if isCurrent(link.href)}
							<span
								in:receive={{ key: 'marker' }}
								out:send={{ key: 'marker' }}
								class="absolute inset-x-4 bottom-1.5 h-[3px] rounded-full bg-leaf"
							></span>
						{/if}
					</a>
				</li>
			{/each}
		</ul>

		<div class="flex items-center gap-1">
			<a
				href="/donate"
				class="hidden min-h-11 items-center px-4 font-medium transition-colors hover:text-leaf lg:inline-flex"
			>
				Pledge support
			</a>
			<a href="/apply" class="btn !min-h-11 !px-6 !text-base max-[380px]:!px-4">Apply</a>
			<button
				bind:this={toggle}
				type="button"
				class="relative h-11 w-11 rounded-full lg:hidden"
				aria-label={open ? 'Close menu' : 'Open menu'}
				aria-expanded={open}
				aria-controls="menu"
				on:click={() => setOpen(!open)}
			>
				<span
					class="absolute left-3 h-0.5 w-5 rounded bg-white transition-all duration-300 {open
						? 'top-[21px] rotate-45'
						: 'top-[17px]'}"
				></span>
				<span
					class="absolute left-3 h-0.5 w-5 rounded bg-white transition-all duration-300 {open
						? 'top-[21px] -rotate-45'
						: 'top-[25px]'}"
				></span>
			</button>
		</div>
	</nav>
</header>

{#if open}
	<div
		id="menu"
		bind:this={menu}
		transition:fade={{ duration: ms(180) }}
		class="on-dark fixed inset-0 z-40 overflow-y-auto bg-ink px-8 pt-28 pb-10 text-white lg:hidden"
	>
		<ul>
			{#each [...links, { href: '/donate', label: 'Pledge support' }] as link, i (link.href)}
				<li in:fly={{ y: 24, duration: ms(420), delay: ms(50 + i * 45), easing: cubicOut }}>
					<a
						href={link.href}
						aria-current={isCurrent(link.href) ? 'page' : undefined}
						on:click={() => setOpen(false)}
						class="block py-3 text-3xl font-bold aria-[current=page]:text-leaf"
					>
						{link.label}
					</a>
				</li>
			{/each}
		</ul>
	</div>
{/if}
