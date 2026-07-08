import { AddTechStackModal } from "@/components/admin/techStacks/AddTechStackModal";
import { columns } from "@/components/admin/techStacks/columns";
import { DataTable } from "@/components/DataTable";
import { useGetTechStack } from "@/hooks/queries/tech-stack/useGetTechStack";

function TechStacksPage() {
  const { data: techStack, isLoading } = useGetTechStack();

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-brand-blue text-brand-white">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-white/50">
          Loading tech stacks...
        </span>
      </div>
    );
  }

  return (
    <div className="p-4 mx-auto max-w-screen-2xl md:p-6 2xl:p-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow/80">
            Admin
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Tech Stack
          </h1>
        </div>
        <AddTechStackModal />
      </div>
      <DataTable columns={columns} data={techStack ?? []} />
    </div>
  );
}

export default TechStacksPage;
