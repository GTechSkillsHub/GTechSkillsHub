/** True once a dated deadline ("Sep 15, 2025") has passed. "Rolling Basis" etc. never close. */
export function isClosed(deadline: string | null | undefined, now = Date.now()) {
	if (!deadline || !/\d{4}/.test(deadline)) return false;
	const day = Date.parse(deadline);
	return !Number.isNaN(day) && now > day + 24 * 60 * 60 * 1000;
}
