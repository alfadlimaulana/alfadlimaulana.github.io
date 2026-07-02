import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="projects" element={<Projects />} />
          <Route path="project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<ErrorPage />} />
        </Route>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="projects" replace />} />

          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/edit/:id" element={<EditProject />} />
          <Route path="tech-stacks" element={<TechStacksPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
