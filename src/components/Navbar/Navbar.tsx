import { useTranslation } from "@/i18n/useTranslation";
import { NavLink } from "react-router-dom";
import { navItems } from "./navItems";
import "./Navbar.css";

function Navbar() {
	const { translate, localePath } = useTranslation();

	return (
		<header className="navbar">
			<nav className="navbar-pill" aria-label="Primary">
				{navItems.map(({ to, labelId, icon: Icon }) => (
					<NavLink
						key={to}
						to={localePath(to)}
						end={to === "/"}
						className={({ isActive }) =>
							isActive ? "navbar-link navbar-link-active" : "navbar-link"
						}
					>
						<Icon className="navbar-icon" size={16} aria-hidden="true" />
						<span className="navbar-label">{translate(labelId)}</span>
					</NavLink>
				))}
			</nav>
		</header>
	);
}

export default Navbar;
