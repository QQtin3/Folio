import { categoryTranslationId } from "@/data/projects";
import { useTranslation } from "@/i18n/useTranslation";
import type { Project } from "@/types";
import "./ProjectCover.css";

export type CoverVariant = "label" | "thumbnail";

interface ProjectCoverProps {
	project: Project;
	/**
	 * "label" → accent cover with category + title (default).
	 * "thumbnail" → the project image laid over the accent cover, keeping the
	 * highlight colour and the name/category caption. Falls back to "label" when
	 * the project has no image.
	 */
	variant?: CoverVariant;
}

function ProjectCover({ project, variant = "label" }: ProjectCoverProps) {
	const { translate } = useTranslation();
	const accent = project.accent ?? "var(--color-accent)";
	const showImage = variant === "thumbnail" && Boolean(project.image);

	return (
		<div
			className={
				showImage
					? "cover cover-generated cover-thumbnail"
					: "cover cover-generated"
			}
			style={{ "--cover-accent": accent } as React.CSSProperties}
			role="img"
			aria-label={`${project.title} preview`}
		>
			{showImage ? (
				<img
					className="cover-image"
					src={project.image}
					alt=""
					loading="lazy"
				/>
			) : (
				<div className="cover-window">
					<span className="cover-dot" />
					<span className="cover-dot" />
					<span className="cover-dot" />
				</div>
			)}
			<div className="cover-body">
				<span className="cover-category">
					{translate(categoryTranslationId(project.category))}
				</span>
				<span className="cover-title">{project.title}</span>
			</div>
		</div>
	);
}

export default ProjectCover;
