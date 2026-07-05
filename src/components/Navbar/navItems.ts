import { Home, Rocket, Star, UserRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
	to: string;
	/** Dictionary ID for the label, e.g. "nav.home". */
	labelId: string;
	icon: LucideIcon;
}

export const navItems: NavItem[] = [
	{ to: "/", labelId: "nav.home", icon: Home },
	{ to: "/projects", labelId: "nav.projects", icon: Rocket },
	{ to: "/about", labelId: "nav.about", icon: UserRound },
	{ to: "/contact", labelId: "nav.contact", icon: Star },
];
