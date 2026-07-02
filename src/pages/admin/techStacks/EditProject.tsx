"use client";

import { useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { Input } from "../../../components/ui/input";
import { Textarea } from "../../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";

import { format } from "date-fns";
import { cn } from "../../../lib/utils";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "../../../components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../../components/ui/popover";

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
} from "../../../components/ui/form";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { useGetProjectById } from "../../../hooks/queries/project/useGetProjectById";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../lib/api";
import {
  EditImageGallery,
  ImageGalleryState,
} from "../../../components/admin/projects/EditImageGallery";
import { useRef } from "react";
import { useGetTechStack } from "../../../hooks/queries/tech-stack/useGetTechStack";
import { TechStack } from "../../../types/project";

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

  if (isFetching) return <div className="p-10">Loading project data...</div>;

  return (
    <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-bold">Edit Project</h2>

        <nav>
          <ol className="flex items-center gap-2">
            <li>
              <Link className="font-medium" to="/admin">
                Dashboard /
              </Link>
            </li>
            <li className="font-medium text-primary">Edit Project</li>
          </ol>
        </nav>
      </div>

      <div className="flex flex-col gap-9">
        <div className="rounded-sm border border-stroke bg-brand-grey shadow-default">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="p-6">
                <div className="mb-4 flex flex-col gap-6 xl:flex-row">
                  <FormField
                    control={form.control}
                    name="title"
                    render={({ field }) => (
                      <FormItem className="w-3/4">
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan nama proyek"
                            className="text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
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
                      <FormItem className="w-1/3">
                        <FormLabel>Start Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"default"}
                                className={cn(
                                  "w-full pl-3 text-left font-normal",
                                  !field.value && "text-gray-700",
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
                          <PopoverContent className="w-auto p-0" align="start">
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
                      <FormItem className="w-3/4">
                        <FormLabel>Position</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Masukkan posisi anda di proyek ini"
                            className="text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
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
                      <FormItem className="w-1/3">
                        <FormLabel>End Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant={"default"}
                                className={cn(
                                  "w-full pl-3 text-left font-normal",
                                  !field.value && "text-gray-700",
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
                          <PopoverContent className="w-auto p-0" align="start">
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
                        <FormLabel>Description</FormLabel>
                        <FormControl>
                          <Textarea
                            id="desc"
                            placeholder="Jelaskan tentang proyek ini"
                            className="text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex flex-col gap-3">
                    <FormLabel>Job Description</FormLabel>
                    {jobDescFields.fields?.map((item, index) => {
                      return (
                        <div key={item.id} className="flex items-stretch">
                          <div className="w-full">
                            <FormField
                              control={form.control}
                              name={`jobDescs.${index}.desc`}
                              render={({ field }) => (
                                <FormItem>
                                  <FormControl>
                                    <Textarea
                                      placeholder="Sebutkan dengan titik koma sebagai pemisah (ex: mengerjakan ...;bertanggung jawab ...)"
                                      className={`text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0 ${index > 0 && "rounded-r-none"}`}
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
                              size="custom"
                              onClick={() => jobDescFields.remove(index)}
                              variant="outline"
                              className="border-red-500 rounded-l-none px-6"
                            >
                              -
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    <Button
                      type="button"
                      onClick={() => jobDescFields.append({ desc: "" })}
                      variant="default"
                      className="self-end px-6 py-2 h-fit"
                    >
                      +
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
                          <FormLabel>Link Github</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Masukkan link github proyek"
                              className="text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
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
                          <FormLabel>Link Website</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Masukkan link deploy website"
                              className="text-white bg-transparent focus-visible:ring-brand-yellow focus-visible:ring-offset-0"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex flex-col gap-4">
                    <FormLabel>Tech Stack</FormLabel>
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
                                      className={`text-white bg-transparent ring-0 ring-offset-0 focus:ring-offset-1 focus:ring-brand-yellow h-full w-full ${index > 0 && "rounded-r-none border-r-0"}`}
                                    >
                                      <SelectValue placeholder="Pilih teknologi yang digunakan" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent className="capitalize">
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
                              className="border-red-500 rounded-l-none"
                            >
                              -
                            </Button>
                          )}
                        </div>
                      );
                    })}
                    <Button
                      type="button"
                      onClick={() => techStackFields.append({ id: "0" })}
                      variant="default"
                      className="self-end px-6 py-2 h-fit"
                    >
                      +
                    </Button>
                  </div>
                </>

                <Button
                  type="submit"
                  variant="default"
                  className="w-full py-6 mt-8"
                  disabled={updateMutation.isPending}
                >
                  Save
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
