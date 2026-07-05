import PageHeader from "@/components/PageHeader/PageHeader";
import PageMeta from "@/components/PageMeta/PageMeta";
import { skillGroups, timelineYears } from "@/data/profile";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import { variables } from "@/i18n/variables";
import { MapPin, Star, UserRound } from "lucide-react";
import heroImg from "../../../public/hero.png";
import "./About.css";

function About() {
	const { translate } = useTranslation();

	return (
		<div className="page">
			<PageMeta
				title={translate("meta.about.title")}
				description={translate("about.description")}
			/>
			<div className="container container-narrow about">
				<PageHeader
					icon={UserRound}
					eyebrow={translate("about.eyebrow")}
					title={translate("about.title")}
					description={translate("about.description")}
				/>

				<section className="about-intro">
					<div className="about-portrait" aria-hidden="true">
						<img src={heroImg} alt="" />
					</div>
					<div className="about-intro-copy">
						<p className="about-role">
							{translate("profile.role")}
							<span className="about-location">
								<MapPin size={14} aria-hidden="true" />
								{variables.country}
							</span>
						</p>
						<p>{translate("profile.bio1")}</p>
						<p>{translate("profile.bio2")}</p>
					</div>
				</section>

				<section className="about-block">
					<h2 className="about-heading">{translate("about.whatIWorkWith")}</h2>
					<div className="about-skills">
						{skillGroups.map((group) => (
							<div key={group.id} className="about-skill">
								<h3>{translate(`skill.group.${group.id}`)}</h3>
								<ul>
									{group.items.map((item) => (
										<li key={item}>{translate(`skill.item.${item}`)}</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>

				<section className="about-block">
					<h2 className="about-heading">{translate("about.trajectory")}</h2>
					<ol className="about-timeline">
						{timelineYears.map((year) => (
							<li key={year} className="about-timeline-item">
								<span className="about-timeline-year">{year}</span>
								<div className="about-timeline-body">
									<h3>{translate(`timeline.${year}.title`)}</h3>
									<p>{translate(`timeline.${year}.detail`)}</p>
								</div>
							</li>
						))}
					</ol>
				</section>

				<section className="about-cta">
					<p>{translate("about.ctaText")}</p>
					<LocaleLink to="/contact" className="btn btn-primary">
						<Star size={16} aria-hidden="true" />
						{translate("about.ctaButton")}
					</LocaleLink>
				</section>
			</div>
		</div>
	);
}

export default About;
