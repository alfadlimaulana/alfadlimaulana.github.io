import { ColumnDef } from "@tanstack/react-table";
import { differenceInMonths } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Project } from "@/types/project";
import ProjectActions from "@/components/admin/projects/ProjectActions";

export const columns: ColumnDef<Project>[] = [
  {
    accessorKey: "title",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Nama
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
  },
  {
    accessorKey: "position",
    header: "Posisi",
  },
  {
    header: "Durasi",
    cell: ({ row }) => {
      const monthDifference = row.original.endDate
        ? differenceInMonths(
            new Date(row.original.endDate),
            new Date(row.original.startDate),
          ).toString() + " Bulan"
        : "On progress";
      return <div>{monthDifference}</div>;
    },
  },
  {
    accessorKey: "link.live",
    header: "Link",
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      return <ProjectActions project={row.original} />;
    },
  },
];
