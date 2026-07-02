import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TechStack } from "@/types/project";
import TechStackActions from "@/components/admin/techStacks/TechStackActions";

export const columns: ColumnDef<TechStack>[] = [
  {
    accessorKey: "name",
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
    accessorKey: "image",
    header: "Image",
    cell: ({ row }) => {
      return row.original.image ? (
        <img
          src={row.original.image}
          alt={row.original.name}
          className="w-10 h-10 object-contain"
        />
      ) : (
        "No Image"
      );
    },
  },
  {
    id: "actions",
    header: "Aksi",
    cell: ({ row }) => {
      return <TechStackActions techStack={row.original} />;
    },
  },
];
