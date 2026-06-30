import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import Header from "../../components/admin/Header";
import Sidebar from "../../components/admin/Sidebar";
import { useGetMe } from "../../hooks/queries/auth/useGetMe";

function AdminLayout() {
  const { data, isPending } = useGetMe();

  console.log("ini user", data);

  if (isPending) return <div>Loading...</div>;

  if (!data) return <Navigate to="/login" replace />;

  return (
    <div className="flex h-screen overflow-hidden">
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
