import LanguageToggle from "@/components/LanguageToggle/LanguageToggle";
import Navbar from "@/components/Navbar/Navbar";
import Starfield from "@/components/Starfield/Starfield";
import { Outlet, ScrollRestoration } from "react-router-dom";
import Footer from "./Footer";
import "./Layout.css";

function Layout() {
	return (
		<div className="layout">
			<Starfield />
			<ScrollRestoration />
			<LanguageToggle />
			<Navbar />
			<main className="layout-main">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
}

export default Layout;
