import { Routes, Route, Navigate, BrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";
import Login from "./pages/Login";
import ProjectDetail from "./pages/ProjectDetail";
import Projects from "./pages/Projects";
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import AddProject from "./pages/admin/AddProject";
import { useAuthContext } from "./hooks/useAuthContext";

function App() {
  const { state, dispatch } = useAuthContext();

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
        <Route path="/admin/" element={<AdminLayout />}>
          <Route
            index
            element={state.user ? <Dashboard /> : <Navigate to={"/login"} />}
          />
          <Route
            path="add"
            element={state.user ? <AddProject /> : <Navigate to={"/login"} />}
          />
          <Route
            path="edit/:id"
            element={state.user ? <AddProject /> : <Navigate to={"/login"} />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
