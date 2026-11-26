// Fake Next.js request context for the API tests: the cookie jar that
// next/headers reads, and the paths server actions revalidated.
export const cookieJar = new Map<string, string>();
export const revalidated: string[] = [];

export const resetRequestContext = () => {
  cookieJar.clear();
  revalidated.length = 0;
};
