export type Locale = "fr" | "en";

export const locales: Locale[] = ["fr", "en"];

export const defaultLocale: Locale = "fr";

export const localeStorageKey = "locale";

export const isLocale = (value: unknown): value is Locale =>
	typeof value === "string" && (locales as string[]).includes(value);

/** Reads the saved locale preference, falling back to the default. */
export const getStoredLocale = (): Locale => {
	if (typeof window === "undefined") {
		return defaultLocale;
	}

	const stored = window.localStorage.getItem(localeStorageKey);

	return isLocale(stored) ? stored : defaultLocale;
};
