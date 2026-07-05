import { useContext } from "react";
import { LanguageContext } from "./LanguageContext";
import type { LanguageContextValue } from "./LanguageContext";

export const useTranslation = (): LanguageContextValue => {
	const context = useContext(LanguageContext);

	if (!context) {
		throw new Error("useTranslation must be used within a LanguageProvider.");
	}

	return context;
};
