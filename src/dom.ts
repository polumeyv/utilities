/**
 * DOM type guards. Zero runtime dependencies — they read ambient DOM globals and guard for non-browser
 * runtimes, so importing this module server-side is safe (the consts report `false`; the guards never run).
 */

import { BROWSER } from '@polumeyv/utilities/env';

// The pure value guards that came from ui's is.ts, re-exported so consumers get every is-predicate from one place.
export { isNumberString, isNull, isNotNull } from './predicates.js';

export type FocusableTarget = HTMLElement | { focus: () => void };

export const isBrowser = BROWSER;

export const isIOS =
	isBrowser &&
	!!window?.navigator?.userAgent &&
	(/iP(ad|hone|od)/.test(window.navigator.userAgent) ||
		// iPad Pro Gen3 reports as Macintosh, so fall back to touch-point sniffing.
		((window?.navigator?.maxTouchPoints ?? 0) > 2 && /iPad|Macintosh/.test(window.navigator.userAgent)));

export const isHTMLElement = (v: unknown): v is HTMLElement => v instanceof HTMLElement;

export const isElement = (v: unknown): v is Element => v instanceof Element;

export const isElementOrSVGElement = (v: unknown): v is Element | SVGElement => v instanceof Element || v instanceof SVGElement;

export const isTouch = (e: PointerEvent): boolean => e.pointerType === 'touch';

export const isFocusVisible = (el: Element): boolean => el.matches(':focus-visible');

export const isSelectableInput = (v: unknown): v is FocusableTarget & { select: () => void } => v instanceof HTMLInputElement && 'select' in v;

/** Walks up from `node` reporting hidden via computed style, stopping before `stopAt` (exclusive) or at the root. */
export const isElementHidden = (node: HTMLElement, stopAt?: HTMLElement): boolean => {
	if (getComputedStyle(node).visibility === 'hidden') return true;
	let n: HTMLElement | null = node;
	while (n) {
		if (stopAt !== undefined && n === stopAt) return false;
		if (getComputedStyle(n).display === 'none') return true;
		n = n.parentElement;
	}
	return false;
};
