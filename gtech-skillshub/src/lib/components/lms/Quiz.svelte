<script lang="ts">
	import { tick } from 'svelte';
	import { tweened } from 'svelte/motion';
	import { fly, slide } from 'svelte/transition';
	import { cubicOut, ms } from '$lib/motion';
	import type { Question } from '../../../content/quizzes';

	export let questions: Question[] = [];

	let index = 0;
	let answers: (number | null)[] = questions.map(() => null);
	let checked = false;
	let finished = false;
	let focusTarget: HTMLElement;
	const shownScore = tweened(0, { easing: cubicOut });

	$: question = questions[index];
	$: choice = answers[index];
	$: correct = choice === question.answer;
	$: score = questions.filter((q, i) => answers[i] === q.answer).length;
	$: missed = questions.filter((q, i) => answers[i] !== q.answer);

	async function moveFocus() {
		await tick();
		focusTarget?.focus({ preventScroll: true });
		if (focusTarget && focusTarget.getBoundingClientRect().top < 100)
			focusTarget.scrollIntoView({ block: 'center' });
	}

	function next() {
		checked = false;
		if (index < questions.length - 1) index += 1;
		else {
			finished = true;
			shownScore.set(0, { duration: 0 });
			shownScore.set(score, { duration: ms(900) });
		}
		moveFocus();
	}

	function retry() {
		index = 0;
		answers = questions.map(() => null);
		checked = finished = false;
		moveFocus();
	}
</script>

<section
	id="quiz"
	aria-label="Quiz"
	class="on-dark mt-16 overflow-hidden rounded-xl bg-ink p-6 text-white md:p-10"
>
	<div class="flex items-center gap-4">
		<h2 class="text-2xl font-bold">Quiz</h2>
		<div class="flex flex-1 gap-1.5" aria-hidden="true">
			{#each questions as q, i}
				<span class="h-2 flex-1 overflow-hidden rounded-full bg-white/20">
					<span
						class="block h-full origin-left transition-transform duration-500 ease-settle {answers[
							i
						] === q.answer
							? 'bg-leaf'
							: 'bg-amber-300'}"
						style:transform="scaleX({finished || i < index || (i === index && checked) ? 1 : 0})"
					></span>
				</span>
			{/each}
		</div>
	</div>

	{#if finished}
		<div in:fly={{ y: 20, duration: ms(450), easing: cubicOut }} class="mt-8">
			<h3 bind:this={focusTarget} tabindex="-1" class="outline-none">
				<span class="sr-only">You got {score} of {questions.length}.</span>
				<span aria-hidden="true" class="text-6xl font-extrabold md:text-8xl"
					>{Math.round($shownScore)} of {questions.length}</span
				>
			</h3>
			<p class="mt-4 text-xl text-slate-300">
				{missed.length
					? 'Read these again before you retry:'
					: 'Every answer was correct. Well done!'}
			</p>
			{#if missed.length}
				<ul class="mt-4 space-y-4 text-lg">
					{#each missed as q}
						<li>
							<p class="font-bold whitespace-pre-wrap">{q.question}</p>
							<p class="mt-1 text-slate-300">{q.explanation}</p>
						</li>
					{/each}
				</ul>
			{/if}
			<button type="button" class="btn mt-8" on:click={retry}>Try the quiz again</button>
		</div>
	{:else}
		{#key index}
			<form
				in:fly={{ x: index ? 40 : 0, duration: ms(400), easing: cubicOut }}
				on:submit|preventDefault={() => (checked ? next() : (checked = choice !== null))}
				class="mt-8"
			>
				<fieldset>
					<legend>
						<span class="block text-lg text-slate-300"
							>Question {index + 1} of {questions.length}</span
						>
						<span
							bind:this={focusTarget}
							tabindex="-1"
							class="mt-1 block text-2xl leading-snug font-bold whitespace-pre-wrap outline-none md:text-3xl"
							>{question.question}</span
						>
					</legend>
					<div class="mt-6 space-y-3">
						{#each question.options as option, j}
							{@const isAnswer = checked && j === question.answer}
							{@const isWrong = checked && choice === j && !correct}
							<label
								class="flex min-h-14 items-center gap-4 rounded-lg border-2 px-5 py-3 text-lg transition-all duration-200 has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-leaf {isAnswer
									? 'border-leaf bg-leaf font-bold text-ink'
									: isWrong
										? 'nudge border-amber-300 text-amber-200'
										: choice === j
											? 'border-white bg-white/15'
											: 'border-white/30'} {checked
									? ''
									: 'cursor-pointer hover:border-white active:scale-[0.99]'}"
							>
								<input
									type="radio"
									name="question-{index}"
									value={j}
									disabled={checked}
									bind:group={answers[index]}
									class="sr-only"
								/>
								<span class="flex-1">{option}</span>
								{#if isAnswer}<span class="shrink-0">Correct answer</span>
								{:else if isWrong}<span class="shrink-0">Your answer</span>{/if}
							</label>
						{/each}
					</div>
				</fieldset>

				<div aria-live="polite">
					{#if checked}
						<div transition:slide={{ duration: ms(250), easing: cubicOut }}>
							<p class="pt-5 text-xl leading-relaxed">
								<strong class={correct ? 'text-leaf' : 'text-amber-200'}
									>{correct ? 'Correct.' : 'Not quite.'}</strong
								>
								{question.explanation}
							</p>
						</div>
					{/if}
				</div>

				<button type="submit" disabled={choice === null} class="btn mt-7">
					{!checked
						? 'Check answer'
						: index < questions.length - 1
							? 'Next question'
							: 'See your score'}
				</button>
			</form>
		{/key}
	{/if}
</section>

<style>
	.nudge {
		animation: nudge 0.35s ease-out;
	}
	@keyframes nudge {
		25% {
			transform: translateX(-6px);
		}
		60% {
			transform: translateX(4px);
		}
	}
</style>
