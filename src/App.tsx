import {
	Navigate,
	RouterProvider,
	createBrowserRouter,
} from "react-router-dom";
import LocaleLayout from "./components/Layout/LocaleLayout";
import { getStoredLocale } from "./i18n/config";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Home from "./pages/Home/Home";
import NotFound from "./pages/NotFound/NotFound";
import ProjectDetail from "./pages/ProjectDetail/ProjectDetail";
import Projects from "./pages/Projects/Projects";

function RootRedirect() {
	return <Navigate to={`/${getStoredLocale()}`} replace />;
}

const router = createBrowserRouter([
	{ path: "/", element: <RootRedirect /> },
	{
		path: "/:locale",
		element: <LocaleLayout />,
		children: [
			{ index: true, element: <Home /> },
			{ path: "projects", element: <Projects /> },
			{ path: "projects/:slug", element: <ProjectDetail /> },
			{ path: "about", element: <About /> },
			{ path: "contact", element: <Contact /> },
			{ path: "*", element: <NotFound /> },
		],
	},
]);

function App() {
	return <RouterProvider router={router} />;
}

export default App;
