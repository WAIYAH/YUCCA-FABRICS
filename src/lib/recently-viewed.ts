import type { AstroCookies } from 'astro';
import { productsByIds, type ProductCardData } from '~/lib/catalogue';

/**
 * The fabrics a visitor opened most recently, kept in a first-party cookie as product ids ("12-5-9", newest
 * first). It holds no personal data, needs no account and is read only on the server, so it is HttpOnly.
 */
const COOKIE = 'yf_recent';
const MAX_REMEMBERED = 8;
const THIRTY_DAYS = 60 * 60 * 24 * 30;

/** Product ids from the cookie value, newest first; anything malformed is ignored. */
export function parseRecent(value: string | undefined): number[] {
  const ids = (value ?? '').split('-').map(Number).filter((id) => Number.isSafeInteger(id) && id > 0);
  return [...new Set(ids)].slice(0, MAX_REMEMBERED);
}

/** Moves a product to the front of the list and drops the oldest entries past the limit. */
export const addRecent = (ids: number[], productId: number) =>
  [productId, ...ids.filter((id) => id !== productId)].slice(0, MAX_REMEMBERED);

/** Records a product page view. */
export function rememberViewed(cookies: AstroCookies, productId: number) {
  const ids = addRecent(parseRecent(cookies.get(COOKIE)?.value), productId);
  cookies.set(COOKIE, ids.join('-'), { path: '/', httpOnly: true, sameSite: 'lax', secure: true, maxAge: THIRTY_DAYS });
}

/** The visitor's recently viewed fabrics that are still for sale, newest first. */
export async function recentlyViewed(cookies: AstroCookies, { exclude, limit = 4 }: { exclude?: number; limit?: number } = {}): Promise<ProductCardData[]> {
  const ids = parseRecent(cookies.get(COOKIE)?.value).filter((id) => id !== exclude);
  return (await productsByIds(ids)).slice(0, limit);
}
