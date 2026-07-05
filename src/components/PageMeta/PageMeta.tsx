import { useTranslation } from "@/i18n/useTranslation";

interface PageMetaProps {
	/** Page-specific title, e.g. "Projects" or a project name. Suffixed with the site name. */
	title: string;
	/** Meta description for this page, already resolved (translated) by the caller. */
	description: string;
}

/**
 * Sets the document title and meta description for the current route.
 * React 19 hoists <title>/<meta> tags found anywhere in the tree into <head>,
 * so this needs no portal or head-management library.
 */
function PageMeta({ title, description }: PageMetaProps) {
	const { translate } = useTranslation();

	return (
		<>
			<title>{`${title} · ${translate("meta.siteName")}`}</title>
			<meta name="description" content={description} />
		</>
	);
}

export default PageMeta;
