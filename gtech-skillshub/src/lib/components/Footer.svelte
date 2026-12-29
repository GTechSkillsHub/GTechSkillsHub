<script lang="ts">
	import { enhance } from '$app/forms';
	import FormMessage from '$lib/components/FormMessage.svelte';
	import SubmitButton from '$lib/components/SubmitButton.svelte';
	import { siteData } from '$lib/data';
	import { submitter, type Status } from '$lib/submit';

	const { general } = siteData;
	let email = '';
	let status: Status = 'idle';
	let message = '';

	const onSubmit = submitter((s, m) => {
		[status, message] = [s, m];
		if (s === 'sent') email = '';
	});
</script>

<footer class="on-dark bg-ink text-white">
	<div class="wrap grid gap-14 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-[5fr_3fr]">
		<div>
			<h2 class="text-2xl font-bold md:text-3xl">Get our news by email</h2>
			<form
				method="POST"
				action="/contact?/newsletter"
				use:enhance={onSubmit}
				class="mt-6 max-w-lg space-y-4"
			>
				<div class="hidden" aria-hidden="true">
					<label
						>Leave this empty <input
							type="text"
							name="website"
							tabindex="-1"
							autocomplete="off"
						/></label
					>
				</div>
				<label for="newsletter-email" class="sr-only">Email address</label>
				<div class="flex flex-col gap-3 sm:flex-row">
					<input
						id="newsletter-email"
						type="email"
						name="email"
						autocomplete="email"
						bind:value={email}
						required
						placeholder="name@example.com"
						class="input"
					/>
					<SubmitButton {status} label="Subscribe" />
				</div>
				<FormMessage {status} {message} />
			</form>
		</div>

		<nav aria-label="Footer" class="grid grid-cols-2 gap-8 text-lg">
			<ul>
				{#each [['/programs', 'Programs'], ['/learn', 'Learn'], ['/opportunities', 'Opportunities'], ['/apply', 'Apply']] as [href, label]}
					<li>
						<a {href} class="inline-flex min-h-11 items-center transition-colors hover:text-leaf"
							>{label}</a
						>
					</li>
				{/each}
			</ul>
			<ul>
				{#each [['/about', 'About'], ['/contact', 'Contact'], ['/donate', 'Pledge support']] as [href, label]}
					<li>
						<a {href} class="inline-flex min-h-11 items-center transition-colors hover:text-leaf"
							>{label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
	</div>

	<div
		class="wrap flex flex-col gap-x-8 gap-y-2 pb-10 text-slate-300 md:flex-row md:items-center md:justify-between"
	>
		<p>© {new Date().getFullYear()} {general.name}</p>
		<ul class="flex flex-wrap gap-x-7">
			{#each [[general.socials.instagram, 'Instagram'], [general.socials.linkedin, 'LinkedIn']] as [href, label]}
				<li>
					<a
						{href}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 items-center transition-colors hover:text-leaf">{label}</a
					>
				</li>
			{/each}
			<li>
				<a
					href="/privacy"
					class="inline-flex min-h-11 items-center transition-colors hover:text-leaf">Privacy</a
				>
			</li>
			<li>
				<a href="/terms" class="inline-flex min-h-11 items-center transition-colors hover:text-leaf"
					>Terms</a
				>
			</li>
		</ul>
	</div>
</footer>
