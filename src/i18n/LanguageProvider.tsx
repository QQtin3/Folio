import { useCallback, useEffect, useMemo } from "react";
import type { ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LanguageContext } from "./LanguageContext";
import type { TranslateVars } from "./LanguageContext";
import type { Locale } from "./config";
import { defaultLocale, localeStorageKey } from "./config";
import { translations } from "./translations";
import { variables } from "./variables";

/** Replaces every {token} in `text` with a matching variable, leaving unknown tokens intact. */
const interpolate = (text: string, vars: TranslateVars): string =>
	text.replace(/\{(\w+)\}/g, (match, token) =>
		token in vars ? String(vars[token]) : match,
	);

interface LanguageProviderProps {
	locale: Locale;
	children: ReactNode;
}

function LanguageProvider({ locale, children }: LanguageProviderProps) {
	const navigate = useNavigate();
	const location = useLocation();

	useEffect(() => {
		document.documentElement.lang = locale;
		window.localStorage.setItem(localeStorageKey, locale);
	}, [locale]);

	const translate = useCallback(
		(id: string, vars?: TranslateVars) => {
			const entry = translations[id];

			if (!entry) {
				if (import.meta.env.DEV) {
					console.warn(`[i18n] Missing translation for "${id}"`);
				}
				return id;
			}

			const text = entry[locale] ?? entry[defaultLocale];

			return interpolate(text, vars ? { ...variables, ...vars } : variables);
		},
		[locale],
	);

	const localePath = useCallback(
		(path: string) => (path === "/" ? `/${locale}` : `/${locale}${path}`),
		[locale],
	);

	const toggle = useCallback(() => {
		const next: Locale = locale === "fr" ? "en" : "fr";
		const segments = location.pathname.split("/");
		segments[1] = next;
		navigate(segments.join("/") + location.search + location.hash);
	}, [locale, location, navigate]);

	const value = useMemo(
		() => ({ locale, translate, toggle, localePath }),
		[locale, translate, toggle, localePath],
	);

	return (
		<LanguageContext.Provider value={value}>
			{children}
		</LanguageContext.Provider>
	);
}

export default LanguageProvider;
