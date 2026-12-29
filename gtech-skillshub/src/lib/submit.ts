import type { SubmitFunction } from '@sveltejs/kit';

export type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Shared behaviour for every form: send, then report what really happened. */
export const submitter =
	(report: (status: Status, message: string) => void): SubmitFunction =>
	() => {
		report('sending', '');
		return async ({ result }) => {
			if (result.type === 'success') report('sent', result.data?.message ?? 'Sent.');
			else if (result.type === 'failure')
				report('error', result.data?.message ?? 'Please check the form and try again.');
			else report('error', 'We could not reach the server. Check your connection and try again.');
		};
	};

/** Result of a form sent without JavaScript. */
export const fromForm = (form: { success: boolean; message: string } | null | undefined) => ({
	status: (form ? (form.success ? 'sent' : 'error') : 'idle') as Status,
	message: form?.message ?? ''
});
