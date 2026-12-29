import { error } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	const { data: opportunity, error: dbError } = await supabase
		.from('opportunities')
		.select('*')
		.eq('id', params.slug)
		.maybeSingle();

	if (dbError) {
		console.error('Error fetching opportunity:', dbError);
		error(503, 'This page is temporarily unavailable. Please try again shortly.');
	}
	if (!opportunity) error(404, 'Opportunity not found');

	setHeaders({ 'cache-control': 'public, max-age=3600, s-maxage=3600' });
	return { opportunity };
};
