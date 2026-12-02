import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import Login from "./pages/Login";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import AdminLayout from "./pages/admin/AdminLayout";
import ProjectsPage from "./pages/admin/projects/ProjectsPage";
import EditProject from "./pages/admin/projects/EditProject";
import TechStacksPage from "./pages/admin/techStacks/TechStacksPage";
import { useEffect } from "react";

function App() {
  const location = useLocation()

  useEffect(() => {
    const manifestLink = document.querySelector('link[rel="manifest"]');
    if (!manifestLink) return;

    if (location.pathname.startsWith("/admin")) {
      manifestLink.setAttribute("href", "/manifest.webmanifest");
    } else {
      manifestLink.removeAttribute("href");
    }
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="project/:id" element={<ProjectDetail />} />
        <Route path="*" element={<ErrorPage />} />
      </Route>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="projects" replace />} />

        <Route path="login" element={<Login />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/edit/:id" element={<EditProject />} />
        <Route path="tech-stacks" element={<TechStacksPage />} />
      </Route>
    </Routes>
  );
}

export default App;
