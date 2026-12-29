<script lang="ts">
	import { tweened } from 'svelte/motion';
	import { fly } from 'svelte/transition';
	import { enhance } from '$app/forms';
	import AccordionItem from '$lib/components/AccordionItem.svelte';
	import FormMessage from '$lib/components/FormMessage.svelte';
	import Sent from '$lib/components/Sent.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SubmitButton from '$lib/components/SubmitButton.svelte';
	import { siteData } from '$lib/data';
	import { cubicOut, ms } from '$lib/motion';
	import { fromForm, submitter } from '$lib/submit';
	import type { ActionData } from './$types';

	export let form: ActionData;

	const { hero, faq } = siteData.donatePage;
	const amounts = [10, 25, 50, 100];
	const causes = [
		'General Support',
		'Sponsor a Student',
		'Digital Infrastructure',
		'Women Empowerment'
	];

	let { status, message } = fromForm(form);
	let amount: number | null = 25;
	let cause = causes[0];

	const shown = tweened(25, { easing: cubicOut });
	$: shown.set(amount && amount > 0 ? amount : 0, { duration: ms(450) });
	$: digits = amount && amount % 1 ? 2 : 0;
	$: money = $shown.toLocaleString('en-US', {
		minimumFractionDigits: digits,
		maximumFractionDigits: digits
	});

	const onSubmit = submitter((s, m) => ([status, message] = [s, m]));
</script>

<Seo title="Pledge support" description={hero.subtitle} />

<div class="bg-leaf pt-32 pb-16 md:pt-44 md:pb-24">
	<div class="wrap grid gap-12 lg:grid-cols-[1fr_minmax(0,36rem)] lg:gap-20">
		<div>
			<div class="lg:sticky lg:top-36">
				<div class="enter">
					<h1 class="title">{hero.title}</h1>
					<p class="mt-5 max-w-md text-xl leading-relaxed">{hero.subtitle}</p>
				</div>
				{#if status !== 'sent'}
					<div class="mt-10 hidden border-t-2 border-ink pt-6 lg:mt-14 lg:block" aria-hidden="true">
						<p class="text-xl">Your pledge</p>
						<p class="mt-1 text-7xl font-extrabold tracking-tight tabular-nums xl:text-8xl">
							${money}
						</p>
						<div class="relative mt-2 h-10 text-2xl font-bold">
							{#key cause}
								<p
									class="absolute inset-0"
									in:fly={{ y: 16, duration: ms(350), easing: cubicOut }}
									out:fly={{ y: -16, duration: ms(200) }}
								>
									{cause}
								</p>
							{/key}
						</div>
					</div>
				{/if}
			</div>
		</div>

		<div class="rounded-xl bg-white p-6 md:p-10">
			{#if status === 'sent'}
				<Sent
					title="Pledge received"
					{message}
					again="Make another pledge"
					onAgain={() => (status = 'idle')}
				/>
			{:else}
				<form method="POST" use:enhance={onSubmit} class="space-y-9">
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

					<div role="group" aria-labelledby="amount-title">
						<h2 id="amount-title" class="text-2xl font-bold">How much would you like to give?</h2>
						<div class="mt-4 grid grid-cols-4 gap-2 md:gap-3">
							{#each amounts as value}
								<button
									type="button"
									aria-pressed={amount === value}
									on:click={() => (amount = value)}
									class="min-h-12 cursor-pointer rounded-lg border-2 text-lg font-bold transition-all duration-200 active:scale-95 {amount ===
									value
										? 'border-ink bg-ink text-white'
										: 'border-ink/30 hover:border-ink'}">${value}</button
								>
							{/each}
						</div>
						<label for="amount" class="label mt-5">Or enter an amount (US dollars)</label>
						<div class="relative">
							<span aria-hidden="true" class="absolute top-1/2 left-4 -translate-y-1/2 text-lg"
								>$</span
							>
							<input
								id="amount"
								type="number"
								inputmode="decimal"
								name="amount"
								min="1"
								max="1000000"
								step="0.01"
								bind:value={amount}
								required
								class="input !pl-9"
							/>
						</div>
					</div>

					<fieldset>
						<legend class="text-2xl font-bold">What should it support?</legend>
						<div class="mt-4 grid gap-2 sm:grid-cols-2 md:gap-3">
							{#each causes as name}
								<label class="choice text-center">
									<input
										type="radio"
										name="cause"
										value={name}
										bind:group={cause}
										class="sr-only"
									/>
									{name}
								</label>
							{/each}
						</div>
					</fieldset>

					<div class="space-y-6">
						<h2 class="text-2xl font-bold">How can we reach you?</h2>
						<div>
							<label for="name" class="label">Name</label>
							<input
								id="name"
								name="name"
								autocomplete="name"
								maxlength="120"
								required
								class="input"
							/>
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
								class="input"
							/>
						</div>
						<div>
							<label for="msg" class="label">Message (optional)</label>
							<textarea id="msg" name="msg" rows="3" maxlength="5000" class="input"></textarea>
						</div>
					</div>

					<div>
						<FormMessage {status} {message} />
						<div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
							<SubmitButton {status} label="Send pledge" class="btn-dark" />
							<p class="text-lg text-slate-700">No payment is taken now.</p>
						</div>
					</div>
				</form>
			{/if}
		</div>
	</div>
</div>

<section class="mx-auto max-w-3xl px-6 py-20 md:py-28">
	<h2 class="heading">Questions about giving</h2>
	<div class="mt-8">
		{#each faq as item}
			<AccordionItem question={item.question}>{item.answer}</AccordionItem>
		{/each}
	</div>
</section>
