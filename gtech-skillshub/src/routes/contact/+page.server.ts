import type { Actions } from './$types';
import { field, invalid, isBot, isEmail, save, within } from '$lib/server/forms';

const messageSent = 'Message sent successfully! We will get back to you soon.';
const subscribed = 'Thanks for subscribing! You are on the list.';

export const actions: Actions = {
	message: async ({ request }) => {
		const data = await request.formData();
		if (isBot(data)) return { success: true, message: messageSent };

		const row = {
			first_name: field(data, 'first-name'),
			last_name: field(data, 'last-name'),
			email: field(data, 'email'),
			phone: field(data, 'phone') || null,
			message: field(data, 'message')
		};
		if (!isEmail(row.email)) return invalid('Please enter a valid email address.');
		if (
			!within(row.first_name, 80) ||
			!within(row.last_name, 80) ||
			!within(row.message, 5000) ||
			(row.phone && !within(row.phone, 40))
		)
			return invalid('Please check the form: a field is empty or too long.');

		return save('contact_messages', row, { success: messageSent });
	},

	// Posted by the footer on every page.
	newsletter: async ({ request }) => {
		const data = await request.formData();
		if (isBot(data)) return { success: true, message: subscribed };

		const email = field(data, 'email').toLowerCase();
		if (!isEmail(email)) return invalid('Please enter a valid email address.');

		return save(
			'newsletter_subscribers',
			{ email },
			{ success: subscribed, duplicateIsFine: true }
		);
	}
};
