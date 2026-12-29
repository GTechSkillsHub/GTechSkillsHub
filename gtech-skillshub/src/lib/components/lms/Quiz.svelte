<script lang="ts">
	import { CheckCircle2, XCircle, RotateCcw } from 'lucide-svelte';
	import type { Question } from '../../../content/quizzes';

	export let questions: Question[] = [];

	let answers: (number | null)[] = questions.map(() => null);
	let checked = false;

	$: allAnswered = answers.every((a) => a !== null);
	$: score = questions.filter((q, i) => answers[i] === q.answer).length;

	function retry() {
		answers = questions.map(() => null);
		checked = false;
	}
</script>

<section
	aria-labelledby="quiz-title"
	class="mt-16 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:p-10"
>
	<h2 id="quiz-title" class="text-2xl font-bold text-slate-900 md:text-3xl">Check Your Learning</h2>
	<p class="mt-2 mb-8 text-slate-600">
		{questions.length} quick questions. You can try as many times as you like.
	</p>

	<form on:submit|preventDefault={() => (checked = true)}>
		{#each questions as q, i}
			<fieldset class="mb-8" disabled={checked}>
				<legend class="mb-3 text-lg font-bold whitespace-pre-wrap text-slate-900"
					>{i + 1}. {q.question}</legend
				>
				<div class="space-y-2">
					{#each q.options as option, j}
						<label
							class="flex items-start gap-3 rounded-xl border p-4 text-slate-700 {checked &&
							j === q.answer
								? 'border-green-400 bg-green-50'
								: checked && answers[i] === j
									? 'border-red-300 bg-red-50'
									: 'border-slate-200'} {checked ? '' : 'cursor-pointer hover:bg-slate-50'}"
						>
							<input
								type="radio"
								name="question-{i}"
								value={j}
								bind:group={answers[i]}
								class="mt-1 text-blue-600"
							/>
							<span class="flex-1">{option}</span>
							{#if checked && j === q.answer}
								<CheckCircle2
									size={20}
									class="mt-0.5 shrink-0 text-green-600"
									aria-label="Correct answer"
								/>
							{:else if checked && answers[i] === j}
								<XCircle size={20} class="mt-0.5 shrink-0 text-red-500" aria-label="Your answer" />
							{/if}
						</label>
					{/each}
				</div>
				{#if checked}
					<p class="mt-3 text-slate-600">
						<strong class="text-slate-900">
							{answers[i] === q.answer ? 'Correct.' : 'Not yet.'}
						</strong>
						{q.explanation}
					</p>
				{/if}
			</fieldset>
		{/each}

		<div aria-live="polite">
			{#if checked}
				<p class="mb-4 text-xl font-bold text-slate-900">
					You got {score} of {questions.length}.
					{score === questions.length ? 'Excellent work!' : 'Read the notes above, then try again.'}
				</p>
			{/if}
		</div>

		{#if checked}
			<button
				type="button"
				on:click={retry}
				class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 font-bold text-slate-900 transition-colors hover:bg-slate-100"
			>
				<RotateCcw size={18} /> Try Again
			</button>
		{:else}
			<button
				type="submit"
				disabled={!allAnswered}
				class="rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
			>
				Check Answers
			</button>
		{/if}
	</form>
</section>
