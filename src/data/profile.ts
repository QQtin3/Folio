import { variables } from "@/i18n/variables";
import type { ContactCard } from "@/types";

/**
 * Language-neutral profile data. Text shown on the page (role, tagline, intro,
 * bio…) lives in the dictionary; scalar values like name and country live in
 * `i18n/variables.ts`.
 */

/**
 * Skill groups, referenced by dictionary IDs:
 * group label -> `skill.group.<id>`, item label -> `skill.item.<id>`.
 */
export const skillGroups: { id: string; items: string[] }[] = [
	{
		id: "frontend",
		items: ["react", "vue", "typescript", "ux", "tailwind"],
	},
	{
		id: "backend",
		items: ["express", "php", "rest-openapi", "postgresql", "prisma"],
	},
	{
		id: "craft",
		items: [
			"design-patterns",
			"infrastructure-management",
			"git",
			"cicd",
			"monitoring",
		],
	},
];

/** Timeline years; titles/details live under `timeline.<year>.title` / `.detail`. */
export const timelineYears: string[] = ["2026", "2024", "2023", "2019"];

/**
 * Contact entries. Label/description come from the dictionary
 * (`contact.label.<id>` / `contact.desc.<id>`); only neutral values stay here.
 */
export const contactCards: ContactCard[] = [
	{
		id: "email",
		kind: "email",
		value: variables.email,
		href: `mailto:${variables.email}`,
	},
	{
		id: "github",
		kind: "code",
		value: "@QQtin3",
		href: "https://github.com/QQtin3",
	},
	{
		id: "location",
		kind: "location",
		value: `${variables.country}`,
		href: "https://maps.google.com/",
	},
];
