/** True once a dated deadline ("Sep 15, 2025") has passed. "Rolling Basis" etc. never close. */
export function isClosed(deadline: string | null | undefined, now = Date.now()) {
	if (!deadline || !/\d{4}/.test(deadline)) return false;
	const day = Date.parse(deadline);
	return !Number.isNaN(day) && now > day + 24 * 60 * 60 * 1000;
}

/** Whole days until a dated deadline, or null when there is no date or it has passed. */
export function daysLeft(deadline: string | null | undefined, now = Date.now()) {
	if (!deadline || !/\d{4}/.test(deadline) || isClosed(deadline, now)) return null;
	const day = Date.parse(deadline);
	return Number.isNaN(day) ? null : Math.max(0, Math.ceil((day - now) / 86_400_000));
}

/** "Rolling Basis" and "Open Now" already read well without a label. */
export const deadlineText = (deadline: string | null | undefined) =>
	deadline && /\d{4}/.test(deadline) ? `Deadline: ${deadline}` : (deadline ?? '');
