import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Pencil, X } from "lucide-react";

import api from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { TechStack } from "@/types/project";
import { ImagePicker } from "@/components/ui/image-picker";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  image: z.instanceof(File).optional(),
});

type FormValues = z.infer<typeof formSchema>;

type Props = {
  techStack?: TechStack;
};

export function AddTechStackModal({ techStack }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();

  const isEdit = !!techStack;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: FormValues) => {
      const formData = new FormData();

      formData.append("name", values.name);

      if (values.image) {
        formData.append("image", values.image);
      }

      if (isEdit && techStack?.id) {
        const res = await api.patch(`/tech-stack/${techStack.id}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        return res.data;
      }

      const res = await api.post("/tech-stack", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return res.data;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["tech-stack"],
      });

      setIsOpen(false);
      form.reset();
    },
  });

  const onSubmit = (values: FormValues) => {
    mutation.mutate(values);
  };

  useEffect(() => {
    if (!isOpen) return;

    form.reset({
      name: techStack?.name ?? "",
      image: undefined,
    });
  }, [isOpen, techStack, form]);

  return (
    <>
      {techStack ? (
        <Button
          variant="link"
          size="icon"
          onClick={() => setIsOpen(true)}
          className="text-white"
        >
          Edit
        </Button>
      ) : (
        <Button onClick={() => setIsOpen(true)}>Add Tech Stack</Button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-md border border-stroke bg-[#1a222c] shadow-lg">
            <div className="flex items-center justify-between border-b border-stroke p-6">
              <h2 className="text-xl font-bold text-white">
                {isEdit ? "Edit Tech Stack" : "Add New Tech Stack"}
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 transition-colors hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div className="flex gap-4">
                    <FormField
                      control={form.control}
                      name="image"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Image</FormLabel>

                          <FormControl>
                            <ImagePicker
                              value={field.value}
                              previewUrl={techStack?.image ?? undefined}
                              onChange={field.onChange}
                            />
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem className="w-full">
                          <FormLabel>Name</FormLabel>

                          <FormControl>
                            <Input
                              placeholder="React"
                              className="bg-transparent text-white focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                              {...field}
                            />
                          </FormControl>

                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex justify-end gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsOpen(false)}
                      className="border-stroke bg-transparent text-white hover:bg-brand-grey"
                    >
                      Cancel
                    </Button>

                    <Button type="submit" disabled={mutation.isPending}>
                      {mutation.isPending ? "Creating..." : "Save Tech Stack"}
                    </Button>
                  </div>
                </form>
              </Form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
