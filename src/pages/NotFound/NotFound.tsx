import PageMeta from "@/components/PageMeta/PageMeta";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import { Home, Rocket } from "lucide-react";
import "./NotFound.css";

function NotFound() {
	const { translate } = useTranslation();

	return (
		<div className="page container not-found">
			<PageMeta
				title={translate("meta.notFound.title")}
				description={translate("notFound.text")}
			/>
			<Rocket className="not-found-icon" size={48} aria-hidden="true" />
			<p className="eyebrow">{translate("notFound.error")}</p>
			<h1 className="not-found-title">{translate("notFound.title")}</h1>
			<p className="not-found-text">{translate("notFound.text")}</p>
			<LocaleLink to="/" className="btn btn-primary">
				<Home size={16} aria-hidden="true" />
				{translate("notFound.backHome")}
			</LocaleLink>
		</div>
	);
}

export default NotFound;
