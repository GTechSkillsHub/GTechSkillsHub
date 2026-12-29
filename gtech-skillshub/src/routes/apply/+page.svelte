<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import FormMessage from '$lib/components/FormMessage.svelte';
	import Sent from '$lib/components/Sent.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import SubmitButton from '$lib/components/SubmitButton.svelte';
	import { siteData } from '$lib/data';
	import { fromForm, submitter } from '$lib/submit';
	import type { ActionData } from './$types';

	export let form: ActionData;
	export let data;
	$: ({ programs } = data);

	const { hero, requirements } = siteData.applyPage;
	const steps = ['About you', 'How to reach you', 'Your goals'];

	const asked = $page.url.searchParams.get('program') ?? '';
	let program = data.programs.some((p) => p.title === asked) ? asked : '';

	let { status, message } = fromForm(form);
	let stepped = false; // without JavaScript, all three parts show at once
	let step = 0;
	let back = false;
	let groups: HTMLFieldSetElement[] = [];

	onMount(() => (stepped = true));

	const onSubmit = submitter((s, m) => ([status, message] = [s, m]));

	function isValid(i: number) {
		const fields = groups[i].querySelectorAll<HTMLInputElement>('input, select, textarea');
		return [...fields].every((field) => field.reportValidity());
	}

	async function go(to: number) {
		if (to > step && !isValid(step)) return;
		back = to < step;
		step = to;
		status = 'idle';
		await tick();
		groups[step].querySelector<HTMLElement>('input, select')?.focus();
	}

	function onKeydown(event: KeyboardEvent) {
		const inTextarea = event.target instanceof HTMLTextAreaElement;
		const onButton = event.target instanceof HTMLButtonElement;
		if (event.key === 'Enter' && stepped && step < 2 && !inTextarea && !onButton) {
			event.preventDefault();
			go(step + 1);
		}
	}

	function restart() {
		status = 'idle';
		step = 0;
		program = '';
	}
</script>

<Seo title="Apply" description={hero.subtitle} />

<div class="lg:grid lg:min-h-screen lg:grid-cols-[2fr_3fr]">
	<div
		class="bg-leaf px-6 pt-32 pb-12 md:px-12 md:pt-44 lg:pb-20 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]"
	>
		<div class="enter lg:sticky lg:top-40">
			<h1 class="title">{hero.title}</h1>
			<p class="mt-5 max-w-md text-xl leading-relaxed">{hero.subtitle}</p>
			<div>
				<h2 class="mt-10 text-xl font-bold">Who can join</h2>
				<ul class="mt-3 list-disc space-y-1.5 pl-5 text-lg leading-relaxed">
					{#each requirements as requirement}
						<li>{requirement}</li>
					{/each}
				</ul>
			</div>
		</div>
	</div>

	<div class="px-6 py-14 md:px-12 lg:pt-44 lg:pr-[max(3rem,calc((100vw-80rem)/2+3rem))] lg:pl-20">
		{#if status === 'sent'}
			<Sent
				title="Application received"
				{message}
				again="Send another application"
				onAgain={restart}
			>
				<a href="/learn" class="btn">Start a free lesson</a>
			</Sent>
		{:else}
			<!-- Enter moves to the next step, as people expect in a form -->
			<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
			<form method="POST" use:enhance={onSubmit} on:keydown={onKeydown} class="max-w-xl">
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

				{#if stepped}
					<div class="mb-10">
						<div class="flex gap-2" aria-hidden="true">
							{#each steps as _, i}
								<span class="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
									<span
										class="block h-full origin-left bg-ink transition-transform duration-500 ease-settle"
										style:transform="scaleX({i <= step ? 1 : 0})"
									></span>
								</span>
							{/each}
						</div>
						<p class="mt-3 text-lg text-slate-700" aria-live="polite">
							Step {step + 1} of {steps.length}
						</p>
					</div>
				{/if}

				<fieldset
					bind:this={groups[0]}
					hidden={stepped && step !== 0}
					class="step space-y-7"
					class:back
				>
					<legend class="heading mb-7">{steps[0]}</legend>
					<div>
						<label for="name" class="label">Full name</label>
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
						<label for="age" class="label">Age</label>
						<input
							id="age"
							type="number"
							inputmode="numeric"
							name="age"
							min="16"
							max="100"
							required
							aria-describedby="age-help"
							class="input max-w-32"
						/>
						<p id="age-help" class="mt-2 text-lg text-slate-700">You must be at least 16.</p>
					</div>
				</fieldset>

				<fieldset
					bind:this={groups[1]}
					hidden={stepped && step !== 1}
					class="step space-y-7"
					class:back
					class:mt-14={!stepped}
				>
					<legend class="heading mb-7">{steps[1]}</legend>
					<div>
						<label for="phone" class="label">Phone or WhatsApp number</label>
						<input
							id="phone"
							type="tel"
							name="phone"
							autocomplete="tel"
							minlength="5"
							maxlength="40"
							placeholder="+250"
							required
							aria-describedby="phone-help"
							class="input"
						/>
						<p id="phone-help" class="mt-2 text-lg text-slate-700">
							We use it only to contact you about your application.
						</p>
					</div>
					<div>
						<label for="location" class="label">Where do you live?</label>
						<select id="location" name="location" required class="input">
							<option value="">Choose a place</option>
							<option>Mahama Refugee Camp</option>
							<option>Kirehe District (Host Community)</option>
							<option>Other</option>
						</select>
					</div>
				</fieldset>

				<fieldset
					bind:this={groups[2]}
					hidden={stepped && step !== 2}
					class="step space-y-7"
					class:back
					class:mt-14={!stepped}
				>
					<legend class="heading mb-7">{steps[2]}</legend>
					<div>
						<label for="program" class="label">Which program do you want?</label>
						<select id="program" name="program" bind:value={program} required class="input">
							<option value="">Choose a program</option>
							{#each programs as prog}
								<option value={prog.title}>{prog.title} ({prog.duration})</option>
							{/each}
						</select>
					</div>
					<div>
						<label for="motivation" class="label">Why do you want to join?</label>
						<textarea
							id="motivation"
							name="motivation"
							rows="5"
							maxlength="5000"
							required
							aria-describedby="motivation-help"
							class="input"
						></textarea>
						<p id="motivation-help" class="mt-2 text-lg text-slate-700">
							A few simple sentences are enough.
						</p>
					</div>
				</fieldset>

				<div class="mt-8"><FormMessage {status} {message} /></div>

				<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
					{#if stepped && step < 2}
						<button type="button" class="btn btn-dark" on:click={() => go(step + 1)}>Next</button>
					{:else}
						<SubmitButton {status} label="Send application" class="btn-dark" />
					{/if}
					{#if stepped && step > 0}
						<button
							type="button"
							class="link min-h-11 cursor-pointer text-lg"
							on:click={() => go(step - 1)}>Back</button
						>
					{/if}
				</div>
			</form>
		{/if}
	</div>
</div>

<style>
	.step:not([hidden]) {
		animation: from-right 0.45s var(--ease-settle);
	}
	.step.back:not([hidden]) {
		animation-name: from-left;
	}
	@keyframes from-right {
		from {
			opacity: 0;
			transform: translateX(32px);
		}
	}
	@keyframes from-left {
		from {
			opacity: 0;
			transform: translateX(-32px);
		}
	}
</style>
