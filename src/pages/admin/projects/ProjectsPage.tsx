import { columns } from "@/components/admin/projects/columns";
import { DataTable } from "@/components/DataTable";
import { useGetProjects } from "@/hooks/queries/project/useGetProjects";
import { AddProjectModal } from "@/components/admin/projects/AddProjectModal";

function ProjectsPage() {
  const { data: projects, isLoading } = useGetProjects();
  
  if (isLoading) return <p>Loading projects...</p>;

  return (
    <div className="p-4 mx-auto max-w-screen-2xl md:p-6 2xl:p-10">
      <div className="flex justify-end">
        <AddProjectModal />
      </div>
      <DataTable columns={columns} data={projects ?? []} />
    </div>
  );
}

export default ProjectsPage;
