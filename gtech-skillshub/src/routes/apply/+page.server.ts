import type { Actions, PageServerLoad } from './$types';
import { siteData } from '$lib/data';
import { supabase } from '$lib/supabaseClient';
import { field, invalid, isBot, save, within } from '$lib/server/forms';

const success =
	'Application submitted successfully! We will review your application and contact you soon.';

export const load: PageServerLoad = async () => {
	const { data, error } = await supabase
		.from('programs')
		.select('id, title, duration')
		.eq('is_published', true);
	if (error) console.error('Error fetching programs:', error);

	// People must still be able to apply if the list cannot be loaded.
	const programs = data?.length ? data : siteData.programs;
	return {
		programs: programs.map((p) => ({ title: String(p.title), duration: String(p.duration) }))
	};
};

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		if (isBot(data)) return { success: true, message: success };

		const row = {
			name: field(data, 'name'),
			age: Number(field(data, 'age')),
			phone: field(data, 'phone'),
			location: field(data, 'location'),
			program: field(data, 'program'),
			motivation: field(data, 'motivation')
		};
		if (!Number.isInteger(row.age) || row.age < 16 || row.age > 100)
			return invalid('Applicants must be at least 16 years old.');
		if (!within(row.phone, 40, 5)) return invalid('Please enter a valid phone number.');
		if (
			!within(row.name, 120) ||
			!within(row.location, 120) ||
			!within(row.program, 160) ||
			!within(row.motivation, 5000)
		)
			return invalid('Please complete all required fields.');

		return save('applications', row, { success });
	}
};
