/**
 * Currency presentation. Pure: the brand-typed money math (fees, tips) stays in `@polumeyv/lib`.
 */

/** Integer USD cents → "$1,234.56". */
export const formatUSD = (cents: number): string =>
	new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents / 100);
