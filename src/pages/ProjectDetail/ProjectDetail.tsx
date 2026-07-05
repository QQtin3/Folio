import PageMeta from "@/components/PageMeta/PageMeta";
import ProjectCover from "@/components/ProjectCard/ProjectCover";
import { getProjectBySlug, projectTranslationId } from "@/data/projects";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import { ArrowLeft, ArrowUpRight, Calendar, Tag } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useParams } from "react-router-dom";
import remarkGfm from "remark-gfm";
import "./ProjectDetail.css";

function ProjectDetail() {
	const { translate } = useTranslation();
	const { slug } = useParams();
	const project = slug ? getProjectBySlug(slug) : undefined;

	if (!project) {
		return (
			<div className="page container project-detail-missing">
				<PageMeta
					title={translate("projectDetail.notFoundTitle")}
					description={translate("projectDetail.notFoundText")}
				/>
				<h1>{translate("projectDetail.notFoundTitle")}</h1>
				<p>{translate("projectDetail.notFoundText")}</p>
				<LocaleLink to="/projects" className="btn btn-ghost">
					<ArrowLeft size={16} aria-hidden="true" />
					{translate("projectDetail.back")}
				</LocaleLink>
			</div>
		);
	}

	return (
		<div className="page">
			<PageMeta
				title={project.title}
				description={translate(projectTranslationId(project.slug, "summary"))}
			/>
			<article className="container container-narrow project-detail">
				<LocaleLink to="/projects" className="project-detail-back">
					<ArrowLeft size={16} aria-hidden="true" />
					{translate("projectDetail.back")}
				</LocaleLink>

				<header className="project-detail-header">
					<h1 className="project-detail-title">{project.title}</h1>
					<p className="project-detail-summary">
						{translate(projectTranslationId(project.slug, "summary"))}
					</p>
					<div className="project-detail-meta">
						<span>
							<Calendar size={14} aria-hidden="true" />
							{project.year}
						</span>
						<span>
							<Tag size={14} aria-hidden="true" />
							{project.tags.join(" · ")}
						</span>
					</div>
				</header>

				<div className="project-detail-cover">
					<ProjectCover project={project} variant="thumbnail" />
				</div>

				<div className="project-detail-content markdown">
					<ReactMarkdown remarkPlugins={[remarkGfm]}>
						{translate(projectTranslationId(project.slug, "description"))}
					</ReactMarkdown>
				</div>

				{project.links.length > 0 ? (
					<div className="project-detail-links">
						{project.links.map((link) => (
							<a
								key={link.url}
								href={link.url}
								target="_blank"
								rel="noreferrer"
								className="btn btn-ghost"
							>
								{link.label}
								<ArrowUpRight size={16} aria-hidden="true" />
							</a>
						))}
					</div>
				) : null}
			</article>
		</div>
	);
}

export default ProjectDetail;
