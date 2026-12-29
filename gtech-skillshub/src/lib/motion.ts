import { cubicOut } from 'svelte/easing';

export { cubicOut };

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const reduced = () =>
	typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Transition length in ms, or 0 for people who ask their device for less motion. */
export const ms = (duration: number) => (reduced() ? 0 : duration);

/**
 * Lets content rise into place the first time it is scrolled to.
 * It is visible by default, so it still shows without JavaScript.
 */
export function reveal(node: HTMLElement, options: { children?: boolean } = {}) {
	if (reduced() || node.getBoundingClientRect().top < window.innerHeight * 0.95) return;

	const items = options.children ? ([...node.children] as HTMLElement[]) : [node];
	for (const el of items) el.style.opacity = '0';

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
			observer.disconnect();
			items.forEach((el, i) => {
				el.style.opacity = '';
				el.animate(
					[
						{ opacity: 0, transform: 'translateY(16px)' },
						{ opacity: 1, transform: 'none' }
					],
					{ duration: 700, delay: Math.min(i * 70, 240), easing: EASE, fill: 'backwards' }
				);
			});
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	observer.observe(node);
	return { destroy: () => observer.disconnect() };
}
