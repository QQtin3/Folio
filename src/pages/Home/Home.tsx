import PageMeta from "@/components/PageMeta/PageMeta";
import ProjectCard from "@/components/ProjectCard/ProjectCard";
import { skillGroups } from "@/data/profile";
import { projects } from "@/data/projects";
import LocaleLink from "@/i18n/LocaleLink";
import { useTranslation } from "@/i18n/useTranslation";
import { ArrowRight, Rocket, Sparkles, Star } from "lucide-react";
import heroImg from "../../../public/hero.png";
import "./Home.css";

function Home() {
	const { translate } = useTranslation();
	const featured = projects.filter((project) => project.featured);

	return (
		<div className="page home">
			<PageMeta
				title={translate("meta.home.title")}
				description={translate("meta.home.description")}
			/>
			<section className="container home-hero">
				<div className="home-hero-copy">
					<h1 className="home-title">
						{translate("home.greeting")}
						<br />
						<span className="text-accent">{translate("profile.tagline")}</span>
					</h1>
					<p className="home-lead">{translate("profile.intro")}</p>
					<div className="home-cta">
						<LocaleLink to="/projects" className="btn btn-primary">
							<Rocket size={16} aria-hidden="true" />
							{translate("home.viewProjects")}
						</LocaleLink>
						<LocaleLink to="/contact" className="btn btn-ghost">
							<Star size={16} aria-hidden="true" />
							{translate("home.getInTouch")}
						</LocaleLink>
					</div>
				</div>
				<div className="home-hero-visual" aria-hidden="true">
					<img src={heroImg} alt="" className="home-astronaut" />
				</div>
			</section>

			<section className="container home-skills">
				{skillGroups.map((group) => (
					<div key={group.id} className="home-skill">
						<h2 className="home-skill-title">
							{translate(`skill.group.${group.id}`)}
						</h2>
						<ul className="home-skill-list">
							{group.items.map((item) => (
								<li key={item}>{translate(`skill.item.${item}`)}</li>
							))}
						</ul>
					</div>
				))}
			</section>

			<section className="container home-featured">
				<div className="home-section-head">
					<span className="eyebrow">
						<Sparkles size={14} aria-hidden="true" />
						{translate("home.selectedWork")}
					</span>
					<LocaleLink to="/projects" className="home-see-all">
						{translate("home.allProjects")}
						<ArrowRight size={16} aria-hidden="true" />
					</LocaleLink>
				</div>
				<div className="home-grid">
					{featured.map((project) => (
						<ProjectCard
							key={project.slug}
							project={project}
							variant={"thumbnail"}
						/>
					))}
				</div>
			</section>

			<section className="container">
				<div className="home-contact-cta">
					<h2 className="home-contact-title">
						{translate("home.contactTitle")}
					</h2>
					<p className="home-contact-text">{translate("home.contactText")}</p>
					<LocaleLink to="/contact" className="btn btn-primary">
						<Star size={16} aria-hidden="true" />
						{translate("home.contactCta")}
					</LocaleLink>
				</div>
			</section>
		</div>
	);
}

export default Home;
