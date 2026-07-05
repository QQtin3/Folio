import LanguageProvider from "@/i18n/LanguageProvider";
import { defaultLocale, isLocale } from "@/i18n/config";
import { Navigate, useLocation, useParams } from "react-router-dom";
import Layout from "./Layout";

/**
 * Validates the `:locale` route segment. Unknown locales (including old,
 * unprefixed links like `/projects`) are redirected under the default locale.
 */
function LocaleLayout() {
	const { locale } = useParams();
	const location = useLocation();

	if (!isLocale(locale)) {
		return <Navigate to={`/${defaultLocale}${location.pathname}`} replace />;
	}

	return (
		<LanguageProvider locale={locale}>
			<Layout />
		</LanguageProvider>
	);
}

export default LocaleLayout;
