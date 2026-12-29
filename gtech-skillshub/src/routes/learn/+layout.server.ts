import type { LayoutServerLoad } from './$types';

type Meta = { title: string; phase: number; time?: string };

const metadata = import.meta.glob<Meta>('/src/content/curriculum/**/*.svx', {
	import: 'metadata',
	eager: true
});

const modules = Object.entries(metadata)
	.map(([file, meta]) => {
		const path = file.replace('/src/content/curriculum/', '').replace('.svx', '');
		return {
			path,
			number: Number(path.match(/module-(\d+)$/)?.[1] ?? 0),
			phase: Number(meta.phase),
			title: meta.title.replace(/^Module \d+:\s*/, ''),
			time: meta.time ?? ''
		};
	})
	.sort((a, b) => a.number - b.number);

export const load: LayoutServerLoad = () => ({ modules });
