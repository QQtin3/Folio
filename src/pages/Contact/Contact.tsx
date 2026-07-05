import PageHeader from "@/components/PageHeader/PageHeader";
import PageMeta from "@/components/PageMeta/PageMeta";
import { contactCards } from "@/data/profile";
import { useTranslation } from "@/i18n/useTranslation";
import { ArrowUpRight, Github, Mail, MapPin, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./Contact.css";

const iconById: Record<string, LucideIcon> = {
	email: Mail,
	github: Github,
	location: MapPin,
};

function Contact() {
	const { translate } = useTranslation();

	return (
		<div className="page">
			<PageMeta
				title={translate("meta.contact.title")}
				description={translate("contact.description")}
			/>
			<div className="container contact">
				<PageHeader
					icon={Star}
					eyebrow={translate("contact.eyebrow")}
					title={translate("contact.title")}
					description={translate("contact.description")}
				/>

				<div className="contact-grid">
					{contactCards.map((card) => {
						const Icon = iconById[card.id] ?? Star;
						const isExternal = card.href.startsWith("http");

						return (
							<a
								key={card.id}
								href={card.href}
								className="contact-card"
								{...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
							>
								<span className="contact-icon">
									<Icon size={20} aria-hidden="true" />
								</span>
								<div className="contact-info">
									<span className="contact-label">
										{translate(`contact.label.${card.id}`)}
									</span>
									<span className="contact-value">{card.value}</span>
									<span className="contact-desc">
										{translate(`contact.desc.${card.id}`)}
									</span>
								</div>
								<ArrowUpRight
									className="contact-arrow"
									size={18}
									aria-hidden="true"
								/>
							</a>
						);
					})}
				</div>
			</div>
		</div>
	);
}

export default Contact;
