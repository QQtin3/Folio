import type { ComponentProps } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "./useTranslation";

type LocaleLinkProps = ComponentProps<typeof Link>;

/** A react-router Link whose `to` is automatically prefixed with the active locale. */
function LocaleLink({ to, ...rest }: LocaleLinkProps) {
	const { localePath } = useTranslation();
	const target = typeof to === "string" ? localePath(to) : to;

	return <Link to={target} {...rest} />;
}

export default LocaleLink;
