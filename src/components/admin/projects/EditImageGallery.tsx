import { useState, useRef, useEffect } from "react";
import { Trash2, Plus, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Image {
  id: number;
  url: string;
  order: number;
}

export interface ImageGalleryState {
  currentImages: Image[];
  deletedImageIds: number[];
  newFiles: File[];
}

interface EditImageGalleryProps {
  initialImages: Image[];
  onChange: (state: ImageGalleryState) => void;
}

export function EditImageGallery({
  initialImages,
  onChange,
}: EditImageGalleryProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [currentImages, setCurrentImages] = useState<Image[]>(initialImages);
  const [deletedImageIds, setDeletedImageIds] = useState<number[]>([]);
  const [newFiles, setNewFiles] = useState<File[]>([]);

  // Update parent whenever state changes
  useEffect(() => {
    onChange({ currentImages, deletedImageIds, newFiles });
  }, [currentImages, deletedImageIds, newFiles, onChange]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const addedFiles = Array.from(e.target.files);
      setNewFiles((prev) => [...prev, ...addedFiles]);
      // Reset input so the same file can be selected again if needed
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const deleteExistingImage = (imageId: number) => {
    setDeletedImageIds((prev) => [...prev, imageId]);
    setCurrentImages((prev) => prev.filter((img) => img.id !== imageId));
  };

  const deleteNewFile = (index: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const moveImage = (index: number, direction: "left" | "right") => {
    if (direction === "left" && index === 0) return;
    if (direction === "right" && index === currentImages.length - 1) return;

    const newOrder = [...currentImages];
    const swapIndex = direction === "left" ? index - 1 : index + 1;

    // Swap
    const temp = newOrder[index];
    newOrder[index] = newOrder[swapIndex];
    newOrder[swapIndex] = temp;

    setCurrentImages(newOrder);
  };

  return (
    <div className="mb-4 rounded-2xl border border-brand-white/10 p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-brand-white">
            Project Images
          </h3>
          <p className="text-sm text-brand-white/50">
            Manage images. Changes will be saved when you submit the form.
          </p>
        </div>
        <div>
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handleFileChange}
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 rounded-full border-brand-white/15 bg-transparent text-brand-white hover:border-brand-yellow hover:text-brand-yellow hover:bg-transparent"
          >
            <Plus className="h-4 w-4" />
            Add Images
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        {(!currentImages || currentImages.length === 0) &&
          newFiles.length === 0 && (
            <p className="w-full py-4 text-center text-sm italic text-brand-white/40">
              No images uploaded yet.
            </p>
          )}

        {/* Render Existing Images */}
        {currentImages?.map((img, idx) => (
          <div
            key={img.id}
            className="group relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-xl border border-brand-white/10 bg-brand-grey/60"
          >
            <img
              src={img.url}
              alt="Project"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 flex flex-col justify-between bg-brand-blue/70 p-2 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => deleteExistingImage(img.id)}
                  className="grid h-7 w-7 place-items-center rounded-full border border-red-500/40 text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => moveImage(idx, "left")}
                  disabled={idx === 0}
                  className="grid h-7 w-7 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-colors hover:border-brand-yellow hover:text-brand-yellow disabled:opacity-30 disabled:hover:border-brand-white/15 disabled:hover:text-brand-white/70"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="rounded-full border border-brand-white/10 bg-brand-blue/80 px-2 py-0.5 font-mono text-xs text-brand-white/70">
                  {idx + 1}
                </div>
                <button
                  type="button"
                  onClick={() => moveImage(idx, "right")}
                  disabled={idx === currentImages.length - 1}
                  className="grid h-7 w-7 place-items-center rounded-full border border-brand-white/15 text-brand-white/70 transition-colors hover:border-brand-yellow hover:text-brand-yellow disabled:opacity-30 disabled:hover:border-brand-white/15 disabled:hover:text-brand-white/70"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Render New Files Preview */}
        {newFiles.map((file, idx) => (
          <div
            key={`new-${idx}`}
            className="group relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-xl border border-brand-yellow/40 bg-brand-yellow/10"
          >
            <img
              src={URL.createObjectURL(file)}
              alt="New upload"
              className="h-full w-full object-cover opacity-70"
            />
            <div className="absolute left-2 top-2 rounded-full bg-brand-yellow px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-blue">
              New
            </div>

            <div className="absolute inset-0 flex flex-col justify-between bg-brand-blue/70 p-2 opacity-0 transition-opacity group-hover:opacity-100">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => deleteNewFile(idx)}
                  className="grid h-7 w-7 place-items-center rounded-full border border-red-500/40 text-red-300 transition-colors hover:bg-red-500/10 hover:text-red-200"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
