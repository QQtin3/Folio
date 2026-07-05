import type { Locale } from "./config";
import { en } from "./en";
import { fr } from "./fr";

/** One entry per text ID, with every locale's value co-located. */
export type Translation = Record<Locale, string>;

/** Per-locale dictionaries, keyed by locale. Authored under `./fr` and `./en`. */
const dictionaries: Record<Locale, Record<string, string>> = { fr, en };

/**
 * Every translatable string in the app, keyed by a stable ID. The actual values
 * live in the per-locale folders (`./fr`, `./en`), split by page/feature so a
 * translation can be edited in one place. Here they are simply pivoted into the
 * `{ id: { fr, en } }` shape the provider consumes.
 *
 * Values may contain {token} placeholders resolved from `variables.ts` (or from
 * per-call values passed to `translate`).
 */
export const translations: Record<string, Translation> = Object.fromEntries(
	[...new Set([...Object.keys(fr), ...Object.keys(en)])].map((id) => [
		id,
		Object.fromEntries(
			(Object.keys(dictionaries) as Locale[]).map((locale) => [
				locale,
				dictionaries[locale][id] ?? "",
			]),
		) as Translation,
	]),
);
