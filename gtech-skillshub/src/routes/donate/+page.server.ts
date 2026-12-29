import type { Actions } from './$types';
import { field, invalid, isBot, isEmail, save, within } from '$lib/server/forms';

const success =
	'Thank you for your pledge! No payment has been taken. We will email you about how to give.';

export const actions: Actions = {
	default: async ({ request }) => {
		const data = await request.formData();
		if (isBot(data)) return { success: true, message: success };

		const row = {
			name: field(data, 'name'),
			email: field(data, 'email'),
			phone: field(data, 'phone') || null,
			amount_usd: Math.round(Number(field(data, 'amount')) * 100) / 100,
			cause: field(data, 'cause'),
			message: field(data, 'msg') || null
		};
		if (!isEmail(row.email)) return invalid('Please enter a valid email address.');
		if (!(row.amount_usd > 0 && row.amount_usd <= 1_000_000))
			return invalid('Please enter a valid amount.');
		if (
			!within(row.name, 120) ||
			!within(row.cause, 120) ||
			(row.phone && !within(row.phone, 40)) ||
			(row.message && !within(row.message, 5000))
		)
			return invalid('Please check the form: a field is empty or too long.');

		return save('donation_pledges', row, { success });
	}
};
