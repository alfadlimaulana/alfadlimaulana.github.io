import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { Calendar as CalendarIcon, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import api from "@/lib/api";

const formSchema = z.object({
  title: z.string().min(2, "Title must be at least 2 characters").max(50),
  position: z.string().min(2, "Position must be at least 2 characters").max(50),
  startDate: z.date(),
  endDate: z.date().nullable().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function AddProjectModal() {
  const [isOpen, setIsOpen] = useState(false);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      position: "",
      startDate: new Date(),
      endDate: null,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (values: FormValues) => {
      // The backend POST /projects expects JSON Body for CreateProjectDto
      const payload = {
        title: values.title,
        position: values.position,
        startDate: values.startDate.toISOString(),
        endDate: values.endDate ? values.endDate.toISOString() : null,
      };

      const res = await api.post("/projects", payload);
      return res.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      setIsOpen(false);
      form.reset();
      // Redirect to the edit page to complete adding images & descriptions
      navigate(`/admin/projects/edit/${data.id}`);
    },
  });

  function onSubmit(values: FormValues) {
    createMutation.mutate(values);
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow/80">
            Admin
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Projects
          </h1>
        </div>
        <Button
          onClick={() => setIsOpen(true)}
          className="rounded-full bg-brand-yellow px-5 font-semibold text-brand-blue transition-opacity hover:bg-brand-yellow hover:opacity-90"
        >
          Add Project
        </Button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex animate-in items-center justify-center bg-black/60 p-4 fade-in duration-200">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-2xl border border-brand-white/10 bg-brand-blue shadow-2xl">
            <div className="flex items-center justify-between border-b border-brand-white/10 p-6">
              <h2 className="text-xl font-bold">Add New Project</h2>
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
                  className="space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                          Title
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan nama proyek"
                            className="rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="position"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                          Position
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan posisi anda di proyek ini"
                            className="rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex gap-4">
                    <FormField
                      control={form.control}
                      name="startDate"
                      render={({ field }) => (
                        <FormItem className="w-1/2">
                          <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                            Start Date
                          </FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full justify-start rounded-lg border-brand-white/15 bg-transparent pl-3 text-left font-normal text-brand-white hover:bg-brand-white/5",
                                    !field.value && "text-brand-white/40",
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto rounded-xl border border-brand-white/10 bg-brand-blue p-0 z-[60]"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={field.value ?? undefined}
                                onSelect={field.onChange}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="endDate"
                      render={({ field }) => (
                        <FormItem className="w-1/2">
                          <FormLabel className="text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50">
                            End Date
                          </FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full justify-start rounded-lg border-brand-white/15 bg-transparent pl-3 text-left font-normal text-brand-white hover:bg-brand-white/5",
                                    !field.value && "text-brand-white/40",
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent
                              className="w-auto rounded-xl border border-brand-white/10 bg-brand-blue p-0 z-[60]"
                              align="start"
                            >
                              <Calendar
                                mode="single"
                                selected={field.value ?? undefined}
                                onSelect={field.onChange}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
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
                      disabled={createMutation.isPending}
                      className="rounded-full bg-brand-yellow font-semibold text-brand-blue hover:bg-brand-yellow hover:opacity-90"
                    >
                      {createMutation.isPending
                        ? "Creating..."
                        : "Create Project"}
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
