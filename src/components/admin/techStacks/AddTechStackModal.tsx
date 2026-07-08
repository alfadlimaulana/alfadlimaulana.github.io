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

const fieldClass =
  "rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0";
const labelClass =
  "text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50";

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
          variant="ghost"
          onClick={() => setIsOpen(true)}
          className="w-fit self-start rounded-full px-5 text-sm font-medium tracking-[0.1em] text-brand-white/70 hover:bg-brand-white/5 hover:text-brand-yellow sm:self-auto"
        >
          Edit
        </Button>
      ) : (
        <Button
          onClick={() => setIsOpen(true)}
          className="w-fit self-start rounded-full bg-brand-yellow px-5 font-semibold text-brand-blue hover:bg-brand-yellow hover:opacity-90 sm:self-auto"
        >
          Add Tech Stack
        </Button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/60 p-4 fade-in duration-200">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-2xl border border-brand-white/10 bg-brand-blue shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-white/10 p-6">
              <h2 className="text-xl font-bold">
                {isEdit ? "Edit Tech Stack" : "Add New Tech Stack"}
              </h2>

              <button
                onClick={() => setIsOpen(false)}
                className="text-brand-white/50 transition-colors hover:text-brand-yellow"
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
                          <FormLabel className={labelClass}>Image</FormLabel>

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
                          <FormLabel className={labelClass}>Name</FormLabel>

                          <FormControl>
                            <Input
                              placeholder="React"
                              className={fieldClass}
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
                      className="rounded-full border-brand-white/15 bg-transparent text-brand-white hover:bg-brand-white/5"
                    >
                      Cancel
                    </Button>

                    <Button
                      type="submit"
                      disabled={mutation.isPending}
                      className="rounded-full bg-brand-yellow font-semibold text-brand-blue hover:bg-brand-yellow hover:opacity-90"
                    >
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
