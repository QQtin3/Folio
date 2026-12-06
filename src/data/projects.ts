import type { Project, ProjectCategory } from "@/types";

export const projectCategories: ProjectCategory[] = [
	"Web",
	"Mobile",
	"Tooling",
	"Experiment",
];

/** Maps a category to its dictionary ID, e.g. "Tooling" -> "category.tooling". */
export const categoryTranslationId = (category: ProjectCategory): string =>
	`category.${category.toLowerCase()}`;

/** Builds the dictionary ID for a project's translatable field. */
export const projectTranslationId = (
	slug: string,
	field: "summary" | "description",
): string => `project.${slug}.${field}`;

/**
 * Project metadata. Translatable prose lives in the dictionary, keyed by
 * `project.<slug>.summary` / `project.<slug>.description`.
 */
export const projects: Project[] = [
	{
		slug: "folio-zaxpeaks",
		title: "ZaxPeaks",
		year: 2025,
		category: "Web",
		tags: ["HTML", "CSS", "JS"],
		accent: "#ff7a7a",
		featured: true,
		image: "/project-img/folio-zaxpeaks/thumbnail.jpg",
		links: [{ label: "Lien vers le site", url: "https://www.zaxpeaks.fr" }],
	},
	{
		slug: "extension-zax",
		title: "Zax Extension",
		year: 2023,
		category: "Web",
		tags: ["Manifest V2/V3", "Javascript", "Local storage"],
		accent: "#8bf1ff",
		image: "/project-img/extension-zax/thumbnail.jpg",
		featured: true,
		links: [
			{
				label: "Extension Firefox (MV2)",
				url: "https://addons.mozilla.org/en-US/firefox/addon/siirzax-alerts/",
			},
			{
				label: "Extension Chrome (MV3)",
				url: "https://chrome.google.com/webstore/detail/siirzax-alerts/jafgcempenphpeekdncdeonbkfigdmak/related",
			},
		],
	},
	{
		slug: "tnkalendar",
		title: "TNKalendar",
		year: 2026,
		category: "Web",
		tags: ["Vue", "SQLite", "JWT", "Express"],
		accent: "#5ad164",
		links: [{ label: "Source", url: "https://github.com/QQtin3/TNKalendar" }],
	},
	{
		slug: "schejit",
		title: "POC - Schejit",
		year: 2024,
		category: "Experiment",
		tags: ["PHP", "MySQL", "web-app"],
		accent: "#ffd479",
		image: "/project-img/schejit/thumbnail.jpg",
		links: [
			{ label: "Source", url: "https://github.com/QQtin3/POC-sae301-schejV2" },
		],
	},
	{
		slug: "folio",
		title: "Folio",
		year: 2026,
		category: "Web",
		tags: ["React", "i18n", "Typescript"],
		accent: "#ff8fa3",
		links: [{ label: "Source", url: "https://github.com/QQtin3/folio" }],
	},
	{
		slug: "todoapp",
		title: "Todo App",
		year: 2025,
		category: "Mobile",
		tags: ["Android", "Java"],
		accent: "#7aa2ff",
		links: [],
	},
	{
		slug: "clamsight",
		title: "ClamSight",
		year: 2026,
		category: "Tooling",
		featured: true,
		tags: ["Swift", "SwiftUI", "MacOS"],
		accent: "#7aa2ff",
		image: "/project-img/clamsight/thumbnail.jpg",
		links: [
			{ label: "Source du projet", url: "https://github.com/QQtin3/ClamSight" },
			{ label: "ClamAV", url: "https://www.clamav.net" },
		],
	},
	{
		slug: "pd2-heistelago",
		title: "Payday2 Mod: Heistelago",
		year: 2026,
		category: "Experiment",
		tags: ["Lua", "Python", "SuperBLT", "Archipelago"],
		accent: "#ffd479",
		image: "/project-img/pd2-heistelago/thumbnail.jpg",
		links: [
			{ label: "Source", url: "https://github.com/QQtin3/PD2_Heistelago" },
			{ label: "Archipelago", url: "https://archipelago.gg" },
		],
	},
];

export const getProjectBySlug = (slug: string): Project | undefined =>
	projects.find((project) => project.slug === slug);
