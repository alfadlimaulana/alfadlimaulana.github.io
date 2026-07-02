import { AddTechStackModal } from "@/components/admin/techStacks/AddTechStackModal";
import { columns } from "@/components/admin/techStacks/columns";
import { DataTable } from "@/components/DataTable";
import { useGetTechStack } from "@/hooks/queries/tech-stack/useGetTechStack";

function TechStacksPage() {
  const { data: techStack, isLoading } = useGetTechStack();

  if (isLoading) return <p>Loading tech stacks...</p>;

  return (
    <div className="p-4 mx-auto max-w-screen-2xl md:p-6 2xl:p-10">
      <div className="flex justify-end">
        <AddTechStackModal />
      </div>
      <DataTable columns={columns} data={techStack ?? []} />
    </div>
  );
}

export default TechStacksPage;
