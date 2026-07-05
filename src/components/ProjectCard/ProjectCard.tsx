import { projectTranslationId } from "@/data/projects";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import type { Project } from "@/types";
import ProjectCover from "./ProjectCover";
import type { CoverVariant } from "./ProjectCover";
import "./ProjectCard.css";

interface ProjectCardProps {
	project: Project;
	variant?: CoverVariant;
}

function ProjectCard({ project, variant = "label" }: ProjectCardProps) {
	const { translate } = useTranslation();

	return (
		<article className="project-card">
			<LocaleLink
				to={`/projects/${project.slug}`}
				className="project-card-link"
			>
				<ProjectCover project={project} variant={variant} />
				<div className="project-card-body">
					<p className="project-card-summary">
						{translate(projectTranslationId(project.slug, "summary"))}
					</p>
					<ul className="project-card-tags">
						{project.tags.slice(0, 3).map((tag) => (
							<li key={tag} className="project-card-tag">
								{tag}
							</li>
						))}
					</ul>
				</div>
			</LocaleLink>
		</article>
	);
}

export default ProjectCard;
