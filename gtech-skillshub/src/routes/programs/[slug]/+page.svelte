<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Photo from '$lib/components/Photo.svelte';
	import { siteData } from '$lib/data';
	import Reveal from '$lib/components/Reveal.svelte';
	import { CheckCircle2, ArrowRight, Quote } from 'lucide-svelte';

	export let data;
	$: ({ program } = data);

	// Testimonials are not in the database yet.
	$: testimonials = siteData.programs.find((p) => p.id === program.id)?.testimonials ?? [];
</script>

<Seo title={program.title} description={program.description} />

<div class="min-h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900">
	<section
		class="relative overflow-hidden rounded-b-[3rem] bg-[#0F172A] px-6 pt-48 pb-24 text-white md:px-12"
	>
		<div class="absolute inset-0 opacity-20"><Photo src={program.image_url} /></div>

		<div
			class="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/80 to-transparent"
		></div>

		<div class="relative z-10 mx-auto max-w-7xl">
			<Reveal>
				<span
					class="mb-6 inline-block rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm font-bold tracking-widest text-[#4ADE80] uppercase"
				>
					{program.duration} Program
				</span>
				<h1 class="mb-6 max-w-4xl text-4xl leading-tight font-bold md:text-6xl">
					{program.title}
				</h1>
				<p class="max-w-2xl text-xl leading-relaxed text-slate-300">
					{program.subtitle || 'Empowering youth through digital excellence.'}
				</p>
			</Reveal>
		</div>
	</section>

	<section class="px-6 py-24 pb-12 md:px-12">
		<div class="mx-auto grid max-w-7xl gap-16 lg:grid-cols-3">
			<div class="flex flex-col gap-12 lg:col-span-2">
				<Reveal>
					<div class="mb-12">
						<h2 class="mb-6 text-3xl font-bold text-slate-900">Introduction & Commitment</h2>
						<p class="text-lg leading-relaxed text-slate-600">
							{program.full_description}
						</p>
					</div>
				</Reveal>

				<Reveal delay={0.1}>
					<div class="mb-12">
						<h3 class="mb-6 text-2xl font-bold text-slate-900">Key Program Interventions</h3>
						<div class="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm">
							<ul class="space-y-4">
								{#each program.curriculum ?? [] as item}
									<li class="flex items-start gap-3">
										<CheckCircle2 class="mt-1 shrink-0 text-[#4ADE80]" />
										<span class="text-lg font-medium text-slate-700">{item}</span>
									</li>
								{/each}
							</ul>
						</div>
					</div>
				</Reveal>

				{#if testimonials.length}<div class="mb-12">
						<Reveal delay={0.2}
							><h3 class="mb-6 text-2xl font-bold text-slate-900">Community Feedback</h3>
							<div class="grid gap-6 md:grid-cols-2">
								{#each testimonials as testimonial (testimonial.name)}
									<div
										class="relative rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm"
									>
										<Quote class="absolute top-6 right-6 text-blue-100" size={40} />
										<p class="relative z-10 mb-6 leading-relaxed text-slate-600 italic">
											"{testimonial.text}"
										</p>
										<div>
											<p class="font-bold text-slate-900">{testimonial.name}</p>
											<p class="text-xs font-bold tracking-widest text-[#4ADE80] uppercase">
												{testimonial.role}
											</p>
										</div>
									</div>
								{/each}
							</div></Reveal
						>
					</div>{/if}
			</div>

			<div class="relative hidden lg:block">
				<div class="sticky top-24">
					<Reveal delay={0.3}>
						<div
							class="rounded-[2rem] border border-slate-100 bg-white p-8 shadow-2xl shadow-slate-200/50"
						>
							<span class="mb-2 block text-xs font-bold tracking-widest text-[#4ADE80] uppercase"
								>Join the next cohort</span
							>
							<h3 class="mb-2 text-3xl font-bold text-slate-900">{program.title}</h3>

							<div class="mt-4 mb-8 flex flex-wrap gap-2">
								<span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600"
									>{program.audience}</span
								>
								<span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600"
									>Free of Cost</span
								>
							</div>

							<p class="mb-8 text-sm text-slate-500">
								Applications are open. Limited spots available for dedicated learners.
							</p>

							<a
								href="/apply"
								class="mb-4 inline-flex w-full items-center justify-center rounded-xl bg-[#4ADE80] px-8 py-4 text-lg font-bold text-slate-900 shadow-lg shadow-green-900/10 transition-all hover:scale-[1.02] hover:bg-[#22c55e]"
							>
								Register Now <ArrowRight size={20} class="ml-2" />
							</a>
							<p class="text-center text-xs text-slate-400">Takes 2 minutes to apply</p>
						</div>
					</Reveal>
				</div>
			</div>
		</div>
	</section>

	<!-- Mobile CTA: visible only on small screens -->
	<div class="fixed inset-x-4 bottom-4 z-50 lg:hidden">
		<a
			href="/apply"
			class="flex items-center justify-center gap-2 rounded-xl border-t border-slate-200 bg-[#4ADE80] px-6 py-3 text-lg font-bold text-slate-900 shadow-lg"
		>
			Register Now <ArrowRight size={18} class="ml-1" />
		</a>
	</div>
</div>
