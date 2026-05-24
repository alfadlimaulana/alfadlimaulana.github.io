import { DataTable } from "../../components/DataTable";
import { columns } from "../../components/projects/columns";
import { useGetProjects } from "../../hooks/queries/project/useGetProjects";

function Dashboard() {
  const { data: projects, isLoading } = useGetProjects();

  return (
    <div className="p-4 mx-auto max-w-screen-2xl md:p-6 2xl:p-10">
      <DataTable columns={columns} data={projects ?? []} />
      {isLoading && <p>Loading projects...</p>}
    </div>
  );
}

export default Dashboard;
