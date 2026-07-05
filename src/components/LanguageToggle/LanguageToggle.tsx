import { useTranslation } from "@/i18n/useTranslation";
import { FlagFR, FlagGB } from "./Flags";
import "./LanguageToggle.css";

function LanguageToggle() {
	const { locale, toggle, translate } = useTranslation();
	const isEnglish = locale === "en";

	return (
		<div className="lang-toggle">
			<button
				type="button"
				className="lang-toggle-switch"
				onClick={toggle}
				role="switch"
				aria-checked={isEnglish}
				aria-label={translate("toggle.switch")}
			>
				<span
					className="lang-toggle-thumb"
					data-locale={locale}
					aria-hidden="true"
				/>
				<span
					className={
						isEnglish
							? "lang-toggle-option"
							: "lang-toggle-option lang-toggle-option-active"
					}
				>
					<FlagFR />
				</span>
				<span
					className={
						isEnglish
							? "lang-toggle-option lang-toggle-option-active"
							: "lang-toggle-option"
					}
				>
					<FlagGB />
				</span>
			</button>
		</div>
	);
}

export default LanguageToggle;
