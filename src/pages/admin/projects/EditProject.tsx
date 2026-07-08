"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useGetProjectById } from "@/hooks/queries/project/useGetProjectById";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/api";
import {
  EditImageGallery,
  ImageGalleryState,
} from "@/components/admin/projects/EditImageGallery";
import { useGetTechStack } from "@/hooks/queries/tech-stack/useGetTechStack";
import { TechStack } from "@/types/project";

const formSchema = z.object({
  title: z.string().min(2).max(50),
  position: z.string().min(2).max(50),
  startDate: z
    .date()
    .min(new Date("2020-01-01"))
    .max(new Date(new Date().getTime() + 24 * 60 * 60 * 1000)),
  endDate: z.date().min(new Date("2020-01-01")).nullable(),
  desc: z
    .string()
    .transform((v) => (v.trim() === "" ? undefined : v))
    .optional(),
  jobDescs: z.array(
    z.object({
      desc: z.string().optional(),
    }),
  ),
  sourceCode: z
    .string()
    .transform((v) => (v.trim() === "" ? undefined : v))
    .optional(),
  liveUrl: z
    .string()
    .transform((v) => (v.trim() === "" ? undefined : v))
    .optional(),
  techStackIds: z
    .array(
      z.object({
        id: z.string().optional(),
      }),
    )
    .optional(),
});

type Portfolio = z.infer<typeof formSchema>;

const fieldClass =
  "rounded-lg border-brand-white/15 bg-transparent text-brand-white placeholder:text-brand-white/30 focus-visible:ring-1 focus-visible:ring-brand-yellow focus-visible:ring-offset-0";
const labelClass =
  "text-xs font-medium uppercase tracking-[0.15em] text-brand-white/50";

function EditProject() {
  const navigate = useNavigate();
  const params = useParams();

  const queryClient = useQueryClient();
  const galleryStateRef = useRef<ImageGalleryState | null>(null);

  const { data: projectData, isLoading: isFetching } = useGetProjectById(
    params.id,
  );

  const { data: techStackData } = useGetTechStack();

  // createMutation has been moved to AddProjectModal

  const updateMutation = useMutation({
    mutationFn: async (updatedProject: Record<string, any>) => {
      const res = await api.patch(`/projects/${params.id}`, updatedProject);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["projects", params.id] });
    },
  });

  const form = useForm<Portfolio>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      position: "",
      startDate: new Date(),
      endDate: null,
      desc: "",
      jobDescs: [{ desc: "" }],
      techStackIds: [{ id: "" }],
    },
  });

  const { control } = form;
  const techStackFields = useFieldArray({
    control,
    name: "techStackIds",
  });
  const jobDescFields = useFieldArray({
    control,
    name: "jobDescs",
  });

  useEffect(() => {
    if (projectData) {
      const {
        _id,
        __v,
        createdAt,
        updatedAt,
        desc,
        sourceCode,
        liveUrl,
        ...rest
      } = projectData as any;
      const formattedData = {
        ...rest,
        desc: desc || "",
        sourceCode: sourceCode || "",
        liveUrl: liveUrl || "",
        techStackIds:
          rest.techStacks?.map((item: TechStack) => ({
            id: item.id?.toString(),
          })) || [],
        jobDescs:
          rest.jobDescs?.map((desc: string) => ({
            desc,
          })) || [],
        startDate: rest.startDate ? new Date(rest.startDate) : new Date(),
        endDate: rest.endDate ? new Date(rest.endDate) : null,
      };

      Object.keys(formattedData).forEach((key) => {
        form.setValue(
          key as any,
          formattedData[key as keyof typeof formattedData],
        );
      });
    }
  }, [projectData, form]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const payload = {
      title: values.title,
      position: values.position,
      startDate: values.startDate ? values.startDate.toISOString() : undefined,
      endDate: values.endDate ? values.endDate.toISOString() : undefined,
      desc: values.desc,
      jobDescs: values.jobDescs?.map((j) => j.desc).filter(Boolean),
      sourceCode: values.sourceCode,
      liveUrl: values.liveUrl,
      techStackIds: values.techStackIds
        ?.map((t) => parseInt(t.id || "0", 10))
        .filter((id) => !isNaN(id) && id > 0),
    };

    updateMutation.mutate(payload, {
      onSuccess: async () => {
        // Handle local image changes
        if (galleryStateRef.current) {
          const { currentImages, deletedImageIds, newFiles } =
            galleryStateRef.current;

          try {
            // 1. Delete
            if (deletedImageIds.length > 0) {
              await api.post(`/projects/${params.id}/images/delete`, {
                imageIds: deletedImageIds,
              });
            }

            // 2. Reorder
            // Check if order changed by checking if the IDs match the original order
            // Or just send it anyway
            if (currentImages.length > 0) {
              await api.post(`/projects/${params.id}/images/reorder`, {
                imageIds: currentImages.map((img) => img.id),
              });
            }

            // 3. Upload new
            if (newFiles.length > 0) {
              const imageFormData = new FormData();
              for (let i = 0; i < newFiles.length; i++) {
                imageFormData.append("images", newFiles[i]);
              }
              await api.post(`/projects/${params.id}/images`, imageFormData, {
                headers: { "Content-Type": "multipart/form-data" },
              });
            }
          } catch (err) {
            console.error("Failed to update images", err);
          }
        }

        queryClient.invalidateQueries({ queryKey: ["projects"] });
        queryClient.invalidateQueries({ queryKey: ["projects", params.id] });
        navigate("/admin");
      },
    });
  }

  if (isFetching) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-brand-blue text-brand-white">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-brand-white/50">
          Loading project data...
        </span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-screen-2xl bg-brand-blue p-4 text-brand-white md:p-6 2xl:p-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="mb-2 block text-xs font-medium uppercase tracking-[0.2em] text-brand-yellow/80">
            Admin
          </span>
          <h1 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
            Edit Project
          </h1>
        </div>

        <nav>
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link
                className="text-brand-white/50 transition-colors hover:text-brand-yellow"
                to="/admin"
              >
                Dashboard
              </Link>
            </li>
            <li className="text-brand-white/30">/</li>
            <li className="text-brand-yellow">Edit Project</li>
          </ol>
        </nav>
      </div>

      <div className="flex flex-col gap-9">
        <div className="rounded-2xl border border-brand-white/10">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="p-6">
                <div className="mb-4 flex flex-col gap-6 xl:flex-row">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem className="xl:w-3/4">
                        <FormLabel className={labelClass}>Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan nama proyek"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="startDate"
                    render={({ field }) => (
                      <FormItem className="xl:w-1/3">
                        <FormLabel className={labelClass}>Start Date</FormLabel>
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
                            className="w-auto rounded-xl border border-brand-white/10 bg-brand-blue p-0"
                            align="start"
                          >
                            <Calendar
                              mode="single"
                              selected={field.value}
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

                <div className="mb-4 flex flex-col gap-6 xl:flex-row">
                  <FormField
                    control={form.control}
                    name="position"
                    render={({ field }) => (
                      <FormItem className="xl:w-3/4">
                        <FormLabel className={labelClass}>Position</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan posisi anda di proyek ini"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="endDate"
                    render={({ field }) => (
                      <FormItem className="xl:w-1/3">
                        <FormLabel className={labelClass}>End Date</FormLabel>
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
                            className="w-auto rounded-xl border border-brand-white/10 bg-brand-blue p-0"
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

                <>
                  <FormField
                    control={form.control}
                    name="desc"
                    render={({ field }) => (
                      <FormItem className="mb-4">
                        <FormLabel className={labelClass}>
                          Description
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            id="desc"
                            placeholder="Jelaskan tentang proyek ini"
                            className={fieldClass}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="mb-4 flex flex-col gap-3">
                    <FormLabel className={labelClass}>
                      Job Description
                    </FormLabel>
                    {jobDescFields.fields?.map((item, index) => {
                      return (
                        <div key={item.id} className="flex items-stretch gap-0">
                          <div className="w-full">
                            <FormField
                              control={form.control}
                              name={`jobDescs.${index}.desc`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormControl>
                                    <Textarea
                                      placeholder="Sebutkan dengan titik koma sebagai pemisah (ex: mengerjakan ...;bertanggung jawab ...)"
                                      className={`${fieldClass} ${index > 0 ? "rounded-r-none" : ""}`}
                                      {...field}
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          {index > 0 && (
                            <Button
                              type="button"
                              onClick={() => jobDescFields.remove(index)}
                              variant="outline"
                              className="rounded-l-none border-red-500/30 px-6 text-red-300 hover:bg-red-500/10 hover:text-red-200"
                            >
                              −
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    <Button
                      type="button"
                      onClick={() => jobDescFields.append({ desc: "" })}
                      variant="outline"
                      className="h-fit self-end rounded-full border-brand-white/15 bg-transparent px-6 py-2 text-brand-white hover:border-brand-yellow hover:text-brand-yellow hover:bg-transparent"
                    >
                      + Add
                    </Button>
                  </div>

                  {projectData && (
                    <EditImageGallery
                      initialImages={(projectData as any).images || []}
                      onChange={(state) => {
                        galleryStateRef.current = state;
                      }}
                    />
                  )}

                  <div className="mb-4 flex flex-col gap-6 xl:flex-row">
                    <FormField
                      control={form.control}
                      name="sourceCode"
                      render={({ field }) => (
                        <FormItem className="w-full">
                          <FormLabel className={labelClass}>
                            Link Github
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Masukkan link github proyek"
                              className={fieldClass}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="liveUrl"
                      render={({ field }) => (
                        <FormItem className="w-full">
                          <FormLabel className={labelClass}>
                            Link Website
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Masukkan link deploy website"
                              className={fieldClass}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <FormLabel className={labelClass}>Tech Stack</FormLabel>
                    {techStackFields.fields?.map((item, index) => {
                      return (
                        <div key={item.id} className="flex">
                          <FormField
                            control={form.control}
                            name={`techStackIds.${index}.id`}
                            render={({ field }) => (
                              <FormItem className="w-full">
                                <Select
                                  onValueChange={field.onChange}
                                  value={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger
                                      className={`h-full w-full rounded-lg border-brand-white/15 bg-transparent text-brand-white ring-0 ring-offset-0 focus:ring-1 focus:ring-brand-yellow focus:ring-offset-0 ${
                                        index > 0
                                          ? "rounded-r-none border-r-0"
                                          : ""
                                      }`}
                                    >
                                      <SelectValue placeholder="Pilih teknologi yang digunakan" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="border-brand-white/10 bg-brand-blue capitalize text-brand-white">
                                    {techStackData?.map((item) => (
                                      <SelectItem
                                        key={item.id}
                                        value={item.id.toString()}
                                      >
                                        {item.name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          {index > 0 && (
                            <Button
                              type="button"
                              onClick={() => techStackFields.remove(index)}
                              variant="outline"
                              className="rounded-l-none border-red-500/30 text-red-300 hover:bg-red-500/10 hover:text-red-200"
                            >
                              −
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    <Button
                      type="button"
                      onClick={() => techStackFields.append({ id: "0" })}
                      variant="outline"
                      className="h-fit self-end rounded-full border-brand-white/15 bg-transparent px-6 py-2 text-brand-white hover:border-brand-yellow hover:text-brand-yellow hover:bg-transparent"
                    >
                      + Add
                    </Button>
                  </div>
                </>

                <Button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="mt-8 w-full rounded-full bg-brand-yellow py-6 font-semibold text-brand-blue transition-opacity hover:bg-brand-yellow hover:opacity-90 disabled:opacity-50"
                >
                  {updateMutation.isPending ? "Saving..." : "Save"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default EditProject;
