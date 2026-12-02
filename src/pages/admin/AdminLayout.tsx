import { Navigate, Outlet } from "react-router-dom";
import Header from "../../components/admin/Header";
import Sidebar from "../../components/admin/Sidebar";
import { useGetMe } from "../../hooks/queries/auth/useGetMe";

function AdminLayout() {
  const { data, isPending } = useGetMe();

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-blue text-brand-white">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-white/50">
          Loading...
        </span>
      </div>
    );
  }

  if (!data) return <Navigate to="/admin/login" replace />;

  return (
    <div className="flex h-screen overflow-hidden bg-brand-blue text-brand-white">
      <Sidebar />

      <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
        <Header />

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
