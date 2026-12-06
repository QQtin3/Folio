import { about } from "./about";
import { common } from "./common";
import { contact } from "./contact";
import { home } from "./home";
import { meta } from "./meta";
import { notFound } from "./notFound";
import { projectDetail } from "./projectDetail";
import { projects } from "./projects";

// Long-form project descriptions, authored as Markdown and imported as raw text.
import extensionZax from "./ProjectDetail/extension-zax.md?raw";
import folioZaxpeaks from "./ProjectDetail/folio-zaxpeaks.md?raw";
import folio from "./ProjectDetail/folio.md?raw";
import schejit from "./ProjectDetail/schejit.md?raw";
import tnkalendar from "./ProjectDetail/tnkalendar.md?raw";
import todoapp from "./ProjectDetail/todoapp.md?raw";
import clamsight from "./ProjectDetail/clamsight.md?raw";
import pd2Heistelago from "./ProjectDetail/pd2-heistelago.md?raw";

const descriptions: Record<string, string> = {
	"project.folio-zaxpeaks.description": folioZaxpeaks,
	"project.extension-zax.description": extensionZax,
	"project.tnkalendar.description": tnkalendar,
	"project.schejit.description": schejit,
	"project.folio.description": folio,
	"project.todoapp.description": todoapp,
	"project.clamsight.description": clamsight,
	"project.pd2-heistelago.description": pd2Heistelago,
};

/** Every English string in the app, keyed by its stable translation ID. */
export const en: Record<string, string> = {
	...common,
	...home,
	...projects,
	...about,
	...contact,
	...notFound,
	...projectDetail,
	...descriptions,
	...meta,
};
