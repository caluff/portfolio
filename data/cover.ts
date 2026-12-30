export const coverSrc = "/images/covers/rainy-city.gif";
export const coverAccents = ["purple", "orange", "cyan"] as const;
export type CoverAccent = (typeof coverAccents)[number];
