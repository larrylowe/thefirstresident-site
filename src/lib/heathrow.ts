/** This flag controls both the website links and the standalone rewrite. */
export const heathrowEnabled =
  process.env.VERCEL_ENV === "production"
    ? process.env.HEATHROW_RELEASE === "approved"
    : !process.env.VERCEL && process.env.HEATHROW_LOCAL_PREVIEW === "1";
