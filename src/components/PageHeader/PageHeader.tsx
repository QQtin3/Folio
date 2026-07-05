import type { LucideIcon } from "lucide-react";
import "./PageHeader.css";

interface PageHeaderProps {
	icon: LucideIcon;
	eyebrow: string;
	title: string;
	description?: string;
}

function PageHeader({
	icon: Icon,
	eyebrow,
	title,
	description,
}: PageHeaderProps) {
	return (
		<header className="page-header">
			<span className="eyebrow">
				<Icon size={14} aria-hidden="true" />
				{eyebrow}
			</span>
			<h1 className="page-header-title">{title}</h1>
			{description ? <p className="page-header-desc">{description}</p> : null}
		</header>
	);
}

export default PageHeader;
