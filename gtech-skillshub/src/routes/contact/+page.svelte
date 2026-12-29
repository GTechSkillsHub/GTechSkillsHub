<script lang="ts">
	import { enhance } from '$app/forms';
	import AccordionItem from '$lib/components/AccordionItem.svelte';
	import FormMessage from '$lib/components/FormMessage.svelte';
	import Sent from '$lib/components/Sent.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SubmitButton from '$lib/components/SubmitButton.svelte';
	import { siteData } from '$lib/data';
	import { fromForm, submitter } from '$lib/submit';
	import type { ActionData } from './$types';

	export let form: ActionData;

	const { hero, infoCards } = siteData.contactPage;
	const mail = siteData.general.email;
	const phone = infoCards.find((c) => c.link.startsWith('tel:'));

	let { status, message } = fromForm(form);
	let text = '';
	const limit = 5000;

	const onSubmit = submitter((s, m) => ([status, message] = [s, m]));

	let copied: 'no' | 'yes' | 'failed' = 'no';
	async function copyMail() {
		try {
			await navigator.clipboard.writeText(mail);
			copied = 'yes';
		} catch {
			copied = 'failed';
		}
		setTimeout(() => (copied = 'no'), 3000);
	}

	let showMap = false;
</script>

<Seo title="Contact" description={hero.subtitle} />

<div class="wrap grid gap-14 pt-36 pb-20 md:pt-48 md:pb-28 lg:grid-cols-[5fr_6fr] lg:gap-24">
	<div>
		<div class="enter">
			<h1 class="title">{hero.title}</h1>
			<p class="mt-5 max-w-md text-xl leading-relaxed text-slate-700">{hero.subtitle}</p>
		</div>

		<dl class="mt-12 space-y-8 text-xl">
			<div>
				<dt class="text-lg text-slate-700">Email</dt>
				<dd class="mt-1 flex flex-wrap items-center gap-x-5 gap-y-1">
					<a href="mailto:{mail}" class="link break-all">{mail}</a>
					<button
						type="button"
						on:click={copyMail}
						class="min-h-11 min-w-20 cursor-pointer rounded-full px-4 text-lg font-bold transition-colors {copied ===
						'yes'
							? 'bg-leaf'
							: 'bg-slate-200 hover:bg-slate-300'}"
					>
						{copied === 'yes' ? 'Copied' : 'Copy'}
					</button>
					<span aria-live="polite" class={copied === 'failed' ? 'text-lg' : 'sr-only'}>
						{copied === 'yes'
							? 'Email address copied'
							: copied === 'failed'
								? 'Could not copy. Please select the address.'
								: ''}
					</span>
				</dd>
			</div>
			{#if phone}
				<div>
					<dt class="text-lg text-slate-700">Phone</dt>
					<dd class="mt-1"><a href={phone.link} class="link">{phone.value}</a></dd>
				</div>
			{/if}
			<div>
				<dt class="text-lg text-slate-700">Where we work</dt>
				<dd class="mt-1 font-bold">Mahama Refugee Camp, Kirehe, Rwanda</dd>
			</div>
		</dl>
	</div>

	<div class="rounded-xl bg-slate-100 p-6 md:p-10">
		{#if status === 'sent'}
			<Sent
				title="Message sent"
				{message}
				again="Send another message"
				onAgain={() => {
					status = 'idle';
					text = '';
				}}
			/>
		{:else}
			<h2 class="text-2xl font-bold md:text-3xl">Send us a message</h2>
			<form method="POST" action="?/message" use:enhance={onSubmit} class="mt-7 space-y-6">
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
				<div class="grid gap-6 sm:grid-cols-2">
					<div>
						<label for="first-name" class="label">First name</label>
						<input
							id="first-name"
							name="first-name"
							autocomplete="given-name"
							maxlength="80"
							required
							class="input"
						/>
					</div>
					<div>
						<label for="last-name" class="label">Last name</label>
						<input
							id="last-name"
							name="last-name"
							autocomplete="family-name"
							maxlength="80"
							required
							class="input"
						/>
					</div>
				</div>
				<div>
					<label for="email" class="label">Email</label>
					<input
						id="email"
						type="email"
						name="email"
						autocomplete="email"
						maxlength="254"
						required
						class="input"
					/>
				</div>
				<div>
					<label for="phone" class="label">Phone (optional)</label>
					<input
						id="phone"
						type="tel"
						name="phone"
						autocomplete="tel"
						maxlength="40"
						placeholder="+250"
						class="input"
					/>
				</div>
				<div>
					<label for="message" class="label">Your message</label>
					<textarea
						id="message"
						name="message"
						rows="6"
						maxlength={limit}
						required
						bind:value={text}
						class="input"
					></textarea>
					{#if text.length > limit - 500}
						<p class="mt-1 text-slate-700">{limit - text.length} characters left</p>
					{/if}
				</div>
				<FormMessage {status} {message} />
				<SubmitButton {status} label="Send message" />
			</form>
		{/if}
	</div>
</div>

<section class="bg-slate-200">
	{#if showMap}
		<iframe
			title="Map of Mahama Refugee Camp"
			src="https://maps.google.com/maps?q=Mahama%20Refugee%20Camp,%20Rwanda&t=&z=14&ie=UTF8&iwloc=&output=embed"
			class="block h-[28rem] w-full border-0"
			allowfullscreen
			referrerpolicy="no-referrer-when-downgrade"
		></iframe>
	{:else}
		<div class="wrap flex flex-wrap items-center justify-between gap-6 py-12">
			<div>
				<h2 class="text-2xl font-bold md:text-3xl">Find Mahama on the map</h2>
				<p class="mt-2 text-lg text-slate-700">The map comes from Google and uses more data.</p>
			</div>
			<button type="button" class="btn btn-dark" on:click={() => (showMap = true)}>Show map</button>
		</div>
	{/if}
</section>

<section class="mx-auto max-w-3xl px-6 py-20 md:py-28">
	<h2 class="heading">Common questions</h2>
	<div class="mt-8">
		{#each siteData.home.faq as item}
			<AccordionItem question={item.question}>{item.answer}</AccordionItem>
		{/each}
	</div>
</section>
