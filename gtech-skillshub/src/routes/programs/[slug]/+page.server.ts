import { error } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	const { data: program, error: dbError } = await supabase
		.from('programs')
		.select('*')
		.eq('id', params.slug)
		.eq('is_published', true)
		.maybeSingle();

	if (dbError) {
		console.error('Error fetching program:', dbError);
		error(503, 'This page is temporarily unavailable. Please try again shortly.');
	}
	if (!program) error(404, 'Program not found');

	setHeaders({ 'cache-control': 'public, max-age=3600, s-maxage=3600' });
	return { program };
};
