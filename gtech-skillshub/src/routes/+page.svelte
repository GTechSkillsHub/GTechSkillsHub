<script lang="ts">
	import AccordionItem from '$lib/components/AccordionItem.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import PythonEditor from '$lib/components/PythonEditor.svelte';
	import { reveal } from '$lib/motion';
	import { deadlineText } from '$lib/opportunities';
	import { siteData } from '$lib/data';

	export let data;
	$: ({ programs, opportunities, team } = data);
	$: founders = team.filter((m) => m.role?.includes('Founder'));
	$: members = team.filter((m) => !m.role?.includes('Founder'));

	const home = siteData.home;
	const { requirements, steps } = siteData.applyPage;

	const example = `name = "Aline"

for day in range(1, 4):
    print(name, "- day", day)`;
</script>

<Seo title={home.hero.title} description={home.hero.subtitle} />

<div class="overflow-x-clip text-slate-900">
	<!-- Opening -->
	<section
		class="flex min-h-[100svh] flex-col lg:grid lg:max-h-[1000px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]"
	>
		<div
			class="enter flex flex-col justify-center px-6 pt-32 pb-8 md:px-12 lg:pt-36 lg:pb-16 lg:pl-[max(3rem,calc((100vw-80rem)/2+3rem))]"
		>
			<h1 class="title max-w-xl">
				{home.hero.title}
			</h1>
			<p class="mt-5 max-w-md text-lg leading-relaxed text-slate-700 md:text-xl">
				{home.hero.subtitle}
			</p>
			<div class="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
				<a href="/apply" class="btn">Apply to join</a>
				<a href="/learn" class="link inline-flex min-h-12 items-center text-lg">
					Try a free lesson
				</a>
			</div>
		</div>
		<img
			src="/home/school-visit-1200.webp"
			srcset="/home/school-visit-700.webp 700w, /home/school-visit-1200.webp 1200w"
			sizes="(min-width: 1024px) 52vw, 100vw"
			width="1200"
			height="1472"
			alt={home.hero.photoAlt}
			fetchpriority="high"
			class="h-0 min-h-[260px] w-full flex-1 [animation:settle_1s_var(--ease-settle)_backwards] object-cover object-[50%_45%] lg:h-full lg:min-h-0"
		/>
	</section>
	<p class="wrap py-3 text-sm text-slate-600 lg:text-right">{home.hero.photoCaption}</p>

	<!-- Try a lesson -->
	<section class="on-dark mt-10 bg-ink py-16 text-white md:mt-16 md:py-24">
		<div class="wrap grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
			<div>
				<h2 class="heading">{home.tryPython.title}</h2>
				<p class="mt-5 max-w-md text-lg leading-relaxed text-slate-300">{home.tryPython.text}</p>
				<p class="mt-8 max-w-md text-lg leading-relaxed text-slate-300">
					There are 20 free lessons, each with a short quiz. You do not need an account.
				</p>
				<a href="/learn" class="link mt-4 inline-flex text-lg"> See all lessons </a>
			</div>
			<PythonEditor initialCode={example} id="try-python" rows={5} />
		</div>
	</section>

	<!-- Programs -->
	{#if programs.length}
		<section class="wrap py-20 md:py-28">
			<h2 class="heading">{home.programs.title}</h2>
			<p class="mt-3 text-lg text-slate-700">{home.programs.text}</p>
			<ul
				use:reveal={{ children: true }}
				class="mt-10 divide-y divide-slate-300 border-y border-slate-300 md:mt-14"
			>
				{#each programs as program (program.id)}
					<li>
						<a
							href="/programs/{program.id}"
							class="group grid gap-x-10 gap-y-2 py-7 md:grid-cols-[5fr_6fr_auto] md:items-baseline md:py-9"
						>
							<h3 class="text-2xl font-bold md:text-3xl">
								<span
									data-subject
									class="inline-block transition-[color,transform] duration-300 ease-settle group-hover:translate-x-2 group-hover:text-blue-700"
									>{program.title}</span
								>
							</h3>
							<p class="max-w-prose text-lg leading-relaxed text-slate-700">
								{program.description}
							</p>
							<p class="font-bold md:w-28 md:text-right">{program.duration}</p>
						</a>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<!-- Who can join -->
	<section class="bg-leaf py-16 md:py-24">
		<div class="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
			<div>
				<h2 class="heading">{home.join.title}</h2>
				<ul class="mt-8 list-disc space-y-3 pl-6 text-xl leading-relaxed">
					{#each requirements as requirement}
						<li>{requirement}</li>
					{/each}
				</ul>
			</div>
			<div>
				<h3 class="text-2xl font-bold md:text-3xl">How to apply</h3>
				<ol class="mt-8 list-decimal space-y-3 pl-6 text-xl leading-relaxed">
					{#each steps as step}
						<li>{step.text.replace('the form below', 'the application form')}</li>
					{/each}
				</ol>
				<a href="/apply" class="btn btn-dark mt-9"> Open the application form </a>
			</div>
		</div>
	</section>

	<!-- School visits -->
	<section class="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-[7fr_4fr] lg:items-end lg:gap-14">
		<div>
			<h2 class="heading max-w-2xl">{home.visits.title}</h2>
			<p class="mt-5 max-w-xl text-lg leading-relaxed text-slate-700 md:text-xl">
				{home.visits.text}
			</p>
			<img
				use:reveal
				src="/home/laptop-776.webp"
				width="776"
				height="401"
				alt={home.visits.laptopAlt}
				loading="lazy"
				class="mt-10 w-full max-w-[776px] rounded-xl"
			/>
		</div>
		<img
			use:reveal
			src="/home/team-session-473.webp"
			width="473"
			height="680"
			alt={home.visits.teamAlt}
			loading="lazy"
			class="w-2/3 max-w-[473px] justify-self-end rounded-xl lg:w-full"
		/>
	</section>

	<!-- Team -->
	{#if team.length}
		<section class="bg-slate-100 py-20 md:py-28">
			<div class="wrap">
				<h2 class="heading">{home.team.title}</h2>
				<p class="mt-3 text-lg text-slate-700">{home.team.text}</p>
				<div class="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
					<ul use:reveal={{ children: true }} class="grid grid-cols-2 gap-5 md:gap-8">
						{#each founders as person (person.name)}
							<li>
								<img
									src={person.image_url}
									alt=""
									loading="lazy"
									class="aspect-[4/5] w-full rounded-xl bg-slate-200 object-cover object-top"
								/>
								<p class="mt-4 text-lg leading-snug font-bold md:text-xl">{person.name}</p>
								<p class="mt-1 text-slate-700">{person.role}</p>
							</li>
						{/each}
					</ul>
					<div>
						<ul class="grid gap-x-8 gap-y-5 sm:grid-cols-2">
							{#each members as person (person.name)}
								<li>
									<p class="text-lg font-bold">{person.name}</p>
									<p class="text-slate-700">{person.role}</p>
								</li>
							{/each}
						</ul>
						<a href="/about" class="link mt-6 inline-flex min-h-12 items-center text-lg">
							Read about us
						</a>
						<p class="mt-6 leading-relaxed text-slate-700">
							{home.supporters.title}
							{home.supporters.logos.join(', ')}.
						</p>
					</div>
				</div>
			</div>
		</section>
	{/if}

	<!-- Opportunities -->
	{#if opportunities.length}
		<section class="wrap py-20 md:py-28">
			<h2 class="heading">{home.opportunities.title}</h2>
			<p class="mt-3 text-lg text-slate-700">{home.opportunities.text}</p>
			<ul class="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
				{#each opportunities as opp (opp.id)}
					<li>
						<a data-subject href="/opportunities/{opp.id}" class="link text-2xl leading-snug"
							>{opp.title}</a
						>
						<p class="mt-3 max-w-prose text-lg leading-relaxed text-slate-700">
							{opp.description}
						</p>
						<p class="mt-2 text-slate-700">{opp.provider}. {deadlineText(opp.deadline)}</p>
					</li>
				{/each}
			</ul>
			<a href="/opportunities" class="link mt-10 inline-flex min-h-12 items-center text-lg">
				See all opportunities
			</a>
		</section>
	{/if}

	<!-- Ways to help -->
	<section class="on-dark bg-ink py-20 text-white md:py-28">
		<div class="wrap grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
			<h2 class="heading">{home.help.title}</h2>
			<ul use:reveal={{ children: true }} class="space-y-8">
				{#each home.help.items as item}
					<li class="grid gap-x-8 gap-y-1 sm:grid-cols-[2fr_3fr] sm:items-baseline">
						<a
							href={item.href}
							class="inline-flex min-h-11 items-center justify-self-start text-2xl font-bold underline decoration-leaf decoration-2 underline-offset-8 hover:text-leaf"
						>
							{item.title}
						</a>
						<p class="text-lg leading-relaxed text-slate-300">{item.desc}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- Questions -->
	<section class="mx-auto max-w-3xl px-6 py-20 md:py-28">
		<h2 class="heading">Common questions</h2>
		<div class="mt-8">
			{#each home.faq as item}
				<AccordionItem question={item.question}>{item.answer}</AccordionItem>
			{/each}
		</div>
		<p class="mt-8 text-lg text-slate-700">
			Something else? <a href="/contact" class="link">Send us a message</a>
		</p>
	</section>
</div>
