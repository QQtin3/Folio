import PageHeader from "@/components/PageHeader/PageHeader";
import PageMeta from "@/components/PageMeta/PageMeta";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import type { CoverVariant } from "@/components/ProjectCard/ProjectCover";
import {
	categoryTranslationId,
	projectCategories,
	projectTranslationId,
	projects,
} from "@/data/projects";
import { useTranslation } from "@/i18n/useTranslation";
import type { ProjectCategory } from "@/types";
import { GalleryThumbnails, LayoutGrid, Rocket, Search } from "lucide-react";
import { useMemo, useState } from "react";
import "./Projects.css";

type Filter = ProjectCategory | "All";

const filters: Filter[] = ["All", ...projectCategories];

function Projects() {
	const { translate } = useTranslation();
	const [query, setQuery] = useState("");
	const [activeFilter, setActiveFilter] = useState<Filter>("All");
	const [view, setView] = useState<CoverVariant>("thumbnail");

	const visibleProjects = useMemo(() => {
		const normalized = query.trim().toLowerCase();

		return projects.filter((project) => {
			const matchesFilter =
				activeFilter === "All" || project.category === activeFilter;

			if (!matchesFilter) {
				return false;
			}

			if (normalized.length === 0) {
				return true;
			}

			const haystack = [
				project.title,
				translate(projectTranslationId(project.slug, "summary")),
				...project.tags,
			]
				.join(" ")
				.toLowerCase();

			return haystack.includes(normalized);
		});
	}, [query, activeFilter, translate]);

	const filterLabel = (filter: Filter) =>
		filter === "All"
			? translate("projects.filterAll")
			: translate(categoryTranslationId(filter));

	return (
		<div className="page">
			<PageMeta
				title={translate("meta.projects.title")}
				description={translate("projects.description")}
			/>
			<div className="container">
				<PageHeader
					icon={Rocket}
					eyebrow={translate("projects.eyebrow")}
					title={translate("projects.title")}
					description={translate("projects.description")}
				/>

				<div className="projects-controls">
					<div className="projects-search">
						<Search size={16} aria-hidden="true" />
						<input
							type="search"
							value={query}
							onChange={(event) => setQuery(event.target.value)}
							placeholder={translate("projects.searchPlaceholder")}
							aria-label={translate("projects.searchLabel")}
						/>
					</div>
					<fieldset className="projects-filters">
						<legend className="sr-only">
							{translate("projects.filterLegend")}
						</legend>
						{filters.map((filter) => (
							<button
								key={filter}
								type="button"
								onClick={() => setActiveFilter(filter)}
								className={
									filter === activeFilter
										? "projects-filter projects-filter-active"
										: "projects-filter"
								}
								aria-pressed={filter === activeFilter}
							>
								{filterLabel(filter)}
							</button>
						))}
					</fieldset>

					<fieldset className="projects-view">
						<legend className="sr-only">
							{translate("projects.viewLegend")}
						</legend>
						<button
							type="button"
							onClick={() => setView("label")}
							className={
								view === "label"
									? "projects-view-button projects-view-button-active"
									: "projects-view-button"
							}
							aria-pressed={view === "label"}
							aria-label={translate("projects.viewLabel")}
						>
							<LayoutGrid size={16} aria-hidden="true" />
						</button>
						<button
							type="button"
							onClick={() => setView("thumbnail")}
							className={
								view === "thumbnail"
									? "projects-view-button projects-view-button-active"
									: "projects-view-button"
							}
							aria-pressed={view === "thumbnail"}
							aria-label={translate("projects.viewThumbnail")}
						>
							<GalleryThumbnails size={16} aria-hidden="true" />
						</button>
					</fieldset>
				</div>

				{visibleProjects.length > 0 ? (
					<div className="projects-grid">
						{visibleProjects.map((project) => (
							<ProjectCard
								key={project.slug}
								project={project}
								variant={view}
							/>
						))}
					</div>
				) : (
					<p className="projects-empty">{translate("projects.empty")}</p>
				)}
			</div>
		</div>
	);
}

export default Projects;
