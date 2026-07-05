export type ProjectCategory = "Web" | "Mobile" | "Tooling" | "Experiment";

export interface ProjectLink {
	label: string;
	url: string;
}

/**
 * Project metadata. The brand `title` stays here (language-neutral); the
 * translatable summary/description live in the dictionary under the IDs
 * `project.<slug>.summary` and `project.<slug>.description`.
 */
export interface Project {
	slug: string;
	title: string;
	year: number;
	category: ProjectCategory;
	tags: string[];
	/* Thumbnail/screenshot path. Used in the "thumbnail" card view and on the
	 * project detail page. When absent, the themed accent cover is shown. */
	image?: string;
	accent?: string;
	featured?: boolean;
	links: ProjectLink[];
}

export type ContactKind = "email" | "social" | "code" | "location";

/**
 * Contact entry. The label and description shown in the UI come from the
 * dictionary under `contact.label.<id>` and `contact.desc.<id>`.
 */
export interface ContactCard {
	id: string;
	kind: ContactKind;
	value: string;
	href: string;
}
