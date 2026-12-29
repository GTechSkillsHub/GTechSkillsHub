<script lang="ts">
	import { siteData } from '$lib/data';
	import { Instagram, Linkedin, ArrowRight } from 'lucide-svelte';
	import { enhance } from '$app/forms';
	import type { SubmitFunction } from '@sveltejs/kit';
	import Alert from '$lib/components/Alert.svelte'; // Import Alert

	// Newsletter form state
	let newsletterEmail = '';
	let isSubmitting = false;

	// Alert State
	let alertVisible = false;
	let alertType: 'success' | 'error' = 'success';
	let alertMessage = '';

	function triggerAlert(type: 'success' | 'error', msg: string) {
		alertType = type;
		alertMessage = msg;
		alertVisible = true;
		setTimeout(() => (alertVisible = false), 5000); // Auto hide after 5s
	}

	const handleSubscribe: SubmitFunction = () => {
		isSubmitting = true;
		return async ({ result }) => {
			isSubmitting = false;
			if (result.type === 'success') {
				triggerAlert('success', result.data?.message);
				newsletterEmail = '';
			} else if (result.type === 'failure') {
				triggerAlert('error', result.data?.message);
			} else {
				triggerAlert('error', 'Could not reach the server. Please try again.');
			}
		};
	};
</script>

<Alert
	visible={alertVisible}
	type={alertType}
	message={alertMessage}
	onClose={() => (alertVisible = false)}
/>

<footer class="relative overflow-hidden bg-slate-900 pt-20 pb-0 text-white">
	<div class="relative z-20 mx-auto mb-20 grid max-w-7xl gap-12 px-6 md:grid-cols-4 md:px-12">
		<div class="col-span-1 md:col-span-2">
			<div class="mb-6 flex items-center gap-2 text-2xl font-bold tracking-tighter">
				<img
					src="/favicon.svg"
					alt="Logo"
					class="h-8 w-8 rounded-lg bg-white object-contain p-0.5"
				/>
				{siteData.general.name}.
			</div>
			<p class="mb-8 max-w-sm leading-relaxed text-slate-400">
				{siteData.general.tagline}
			</p>
			<div class="flex gap-4">
				<a
					href={siteData.general.socials.instagram}
					aria-label="Instagram"
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-[#4ADE80] hover:text-slate-900"
				>
					<Instagram size={20} />
				</a>
				<a
					href={siteData.general.socials.linkedin}
					aria-label="LinkedIn"
					target="_blank"
					rel="noopener noreferrer"
					class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all hover:bg-[#4ADE80] hover:text-slate-900"
				>
					<Linkedin size={20} />
				</a>
			</div>
		</div>

		<div>
			<h4 class="mb-6 text-lg font-bold text-white">Explore</h4>
			<ul class="space-y-4 text-slate-400">
				<li><a href="/about" class="transition-colors hover:text-[#4ADE80]">About Us</a></li>
				<li><a href="/programs" class="transition-colors hover:text-[#4ADE80]">Our Programs</a></li>
				<li>
					<a href="/opportunities" class="transition-colors hover:text-[#4ADE80]"
						>Opportunities Hub</a
					>
				</li>
				<li><a href="/contact" class="transition-colors hover:text-[#4ADE80]">Contact</a></li>
			</ul>
		</div>

		<div>
			<h4 class="mb-2 text-lg font-bold text-white">Newsletter</h4>
			<p class="mb-6 text-sm text-slate-400">
				Sign up for our newsletter and never miss an update.
			</p>

			<form
				class="relative w-full"
				method="POST"
				action="/contact?/newsletter"
				use:enhance={handleSubscribe}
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
				<input
					type="email"
					name="email"
					aria-label="Email address"
					bind:value={newsletterEmail}
					required
					placeholder="name@email.com"
					class="h-12 w-full rounded-full border border-white/10 bg-white/5 pr-14 pl-5 text-sm text-white transition-colors placeholder:text-slate-500 focus:border-[#4ADE80] focus:outline-none"
				/>
				<button
					type="submit"
					aria-label="Subscribe"
					disabled={isSubmitting}
					class="absolute top-1 right-1 bottom-1 flex h-10 w-10 items-center justify-center rounded-full bg-[#4ADE80] text-slate-900 transition-transform hover:scale-105 disabled:opacity-60"
				>
					<ArrowRight size={18} />
				</button>
			</form>
		</div>
	</div>

	<div
		class="pointer-events-none absolute bottom-0 left-0 z-0 flex w-full justify-center overflow-hidden leading-none opacity-[0.03] select-none"
	>
		<p
			aria-hidden="true"
			class="text-[14vw] font-black tracking-tighter whitespace-nowrap text-white"
		>
			GTECHSKILLSHUB
		</p>
	</div>

	<div class="relative z-20 border-t border-white/5 bg-slate-900/50 backdrop-blur-sm">
		<div
			class="mx-auto flex max-w-7xl flex-col items-center justify-between px-6 py-8 text-center text-sm text-slate-500 md:flex-row md:px-12 md:text-left"
		>
			<p>© {new Date().getFullYear()} {siteData.general.name}. All rights reserved.</p>
			<div class="mt-4 flex gap-6 md:mt-0">
				<a href="/privacy" class="transition-colors hover:text-white">Privacy</a>
				<a href="/terms" class="transition-colors hover:text-white">Terms</a>
			</div>
		</div>
	</div>
</footer>
