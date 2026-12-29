import { fail } from '@sveltejs/kit';
import { supabase } from '$lib/supabaseClient';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const field = (data: FormData, key: string) => String(data.get(key) ?? '').trim();

export const isEmail = (value: string) => value.length <= 254 && EMAIL.test(value);

export const within = (value: string, max: number, min = 1) =>
	value.length >= min && value.length <= max;

/** Hidden "website" input: people never see it, simple bots fill it in. */
export const isBot = (data: FormData) => field(data, 'website') !== '';

export const invalid = (message: string) => fail(400, { success: false, message });

type SaveOptions = { success: string; duplicateIsFine?: boolean };

/** Inserts a submission. Never reads it back: the public key has no read access. */
export async function save(
	table: string,
	row: Record<string, string | number | null>,
	{ success, duplicateIsFine = false }: SaveOptions
) {
	const { error } = await supabase.from(table).insert(row);
	if (error && !(duplicateIsFine && error.code === '23505')) {
		// Log the code only, so personal details stay out of the server logs.
		console.error(`Could not save to ${table}:`, error.code || 'network error');
		return fail(500, {
			success: false,
			message: 'We could not save this right now. Please try again, or email us instead.'
		});
	}
	return { success: true, message: success };
}
