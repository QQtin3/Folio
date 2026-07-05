import { createContext } from "react";
import type { Locale } from "./config";

export type TranslateVars = Record<string, string | number>;

export interface LanguageContextValue {
	locale: Locale;
	/**
	 * Resolves a translation by its ID for the active locale and substitutes any
	 * {token} placeholders from the variables file (plus optional per-call vars).
	 * Unknown IDs are returned as-is so they are easy to spot.
	 */
	translate: (id: string, vars?: TranslateVars) => string;
	/** Switches to the other locale, keeping the current page. */
	toggle: () => void;
	/** Prefixes an app path with the active locale, e.g. "/projects" -> "/fr/projects". */
	localePath: (path: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
