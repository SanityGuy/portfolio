import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Secret from "./pages/Secret";
import NotFound from "./pages/NotFound";
import Services from './pages/Services'

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "projects", element: <Projects /> },
      { path: "contacts", element: <Contact /> },
    ],
  },
  {
    path: "/washere",
    element: <Secret />,
  },
  {
    path: "/services",
    element: <Services />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default function Router() {
  return <RouterProvider router={router} />;
}
