import { navItems } from "@/components/Navbar/navItems";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import "./Footer.css";

function Footer() {
	const { translate } = useTranslation();
	const year = new Date().getFullYear();

	return (
		<footer className="footer">
			<div className="container footer-inner">
				<div />
				<nav className="footer-nav" aria-label="Footer">
					{navItems.map(({ to, labelId }) => (
						<LocaleLink key={to} to={to} className="footer-link">
							{translate(labelId)}
						</LocaleLink>
					))}
				</nav>
				<p className="footer-note">{translate("footer.copyright", { year })}</p>
			</div>
		</footer>
	);
}

export default Footer;
