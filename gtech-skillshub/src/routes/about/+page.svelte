<script lang="ts">
	import { slide } from 'svelte/transition';
	import Seo from '$lib/components/Seo.svelte';
	import { siteData } from '$lib/data';
	import { cubicOut, ms, reveal } from '$lib/motion';

	export let data;
	$: ({ team } = data);
	const { hero, mission, vision } = siteData.aboutPage;
	const { visits, supporters } = siteData.home;

	let openName: string | null = null;
</script>

<Seo title="About" description={hero.subtitle} />

<section class="wrap enter pt-36 pb-12 md:pt-48 md:pb-16">
	<h1 class="title max-w-5xl">{hero.title}</h1>
	<p class="mt-6 max-w-2xl text-xl leading-relaxed text-slate-700 md:text-2xl md:leading-relaxed">
		{hero.subtitle}
	</p>
</section>

<figure>
	<div class="overflow-hidden">
		<img
			src="/home/school-visit-1200.webp"
			srcset="/home/school-visit-700.webp 700w, /home/school-visit-1200.webp 1200w"
			sizes="100vw"
			width="1200"
			height="1472"
			alt={siteData.home.hero.photoAlt}
			class="photo h-[52vh] min-h-80 w-full object-cover object-[50%_32%] md:h-[72vh]"
		/>
	</div>
	<figcaption class="wrap py-3 text-slate-700">{siteData.home.hero.photoCaption}</figcaption>
</figure>

<section class="wrap grid gap-14 py-20 md:grid-cols-2 md:gap-20 md:py-28">
	{#each [mission, vision] as part}
		<div use:reveal>
			<h2 class="heading">{part.title}</h2>
			<p class="mt-5 max-w-lg text-xl leading-relaxed text-slate-700">{part.description}</p>
		</div>
	{/each}
</section>

<section class="on-dark bg-ink py-20 text-white md:py-28">
	<div class="wrap grid gap-12 lg:grid-cols-[3fr_4fr] lg:items-center lg:gap-20">
		<div>
			<h2 class="heading">{visits.title}</h2>
			<p class="mt-5 max-w-lg text-xl leading-relaxed text-slate-300">{visits.text}</p>
			<a href="/contact" class="link mt-7 inline-flex text-lg">Ask us to visit your school</a>
		</div>
		<img
			use:reveal
			src="/home/laptop-776.webp"
			width="776"
			height="401"
			alt={visits.laptopAlt}
			loading="lazy"
			class="w-full max-w-[776px] rounded-xl"
		/>
	</div>
</section>

{#if team.length}
	<section class="wrap py-20 md:py-28">
		<h2 class="heading">Meet the team</h2>
		<p class="mt-3 text-xl text-slate-700">Choose a person to read what they do.</p>

		<ul class="mt-12 grid items-start gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
			{#each team as person (person.name)}
				{@const open = openName === person.name}
				<li>
					<button
						type="button"
						aria-expanded={open}
						on:click={() => (openName = open ? null : person.name)}
						class="group block w-full cursor-pointer rounded-xl text-left"
					>
						<span class="block overflow-hidden rounded-xl bg-slate-200">
							{#if person.image_url}
								<img
									src={person.image_url}
									alt=""
									loading="lazy"
									class="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 ease-settle group-hover:scale-[1.04] {open
										? 'scale-[1.04]'
										: ''}"
								/>
							{:else}
								<span class="block aspect-[4/5] w-full"></span>
							{/if}
						</span>
						<span class="mt-4 flex items-start justify-between gap-4">
							<span>
								<span class="block text-xl leading-snug font-bold group-hover:text-blue-700"
									>{person.name}</span
								>
								<span class="mt-1 block text-lg leading-snug text-slate-700">{person.role}</span>
							</span>
							{#if person.bio}
								<span aria-hidden="true" class="relative mt-1.5 h-5 w-5 shrink-0">
									<span class="absolute top-[9px] h-0.5 w-5 bg-ink"></span>
									<span
										class="absolute top-[9px] h-0.5 w-5 bg-ink transition-transform duration-300 {open
											? ''
											: 'rotate-90'}"
									></span>
								</span>
							{/if}
						</span>
					</button>
					{#if open && person.bio}
						<div transition:slide={{ duration: ms(320), easing: cubicOut }}>
							<p class="pt-3 text-lg leading-relaxed">{person.bio}</p>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	</section>
{/if}

<section class="bg-leaf">
	<div class="wrap grid gap-8 py-16 md:grid-cols-[1fr_auto] md:items-center md:py-24">
		<div>
			<h2 class="heading">Work with us</h2>
			<p class="mt-4 max-w-xl text-xl leading-relaxed">
				{supporters.title}
				{supporters.logos.join(', ')}. You can mentor a student, offer an internship or give
				equipment.
			</p>
		</div>
		<div class="flex flex-wrap items-center gap-4">
			<a href="/contact" class="btn btn-dark">Contact us</a>
			<a href="/donate" class="btn btn-line">Pledge support</a>
		</div>
	</div>
</section>

<style>
	.photo {
		animation: settle 1s var(--ease-settle) backwards;
	}
</style>
