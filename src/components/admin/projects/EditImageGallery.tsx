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
    <div className="mb-4 p-6 border border-stroke rounded-sm bg-[#1a222c]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white">Project Images</h3>
          <p className="text-sm text-gray-400">
            Manage Images. Changes will be saved when you submit the form.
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
            variant="default"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Images
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        {(!currentImages || currentImages.length === 0) &&
          newFiles.length === 0 && (
            <p className="text-gray-400 text-sm italic py-4 w-full text-center">
              No images uploaded yet.
            </p>
          )}

        {/* Render Existing Images */}
        {currentImages?.map((img, idx) => (
          <div
            key={img.id}
            className="group relative w-48 h-32 rounded-md overflow-hidden bg-black/40 border border-stroke flex-shrink-0"
          >
            <img
              src={img.url}
              alt="Project"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => deleteExistingImage(img.id)}
                  className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-between items-center">
                <button
                  type="button"
                  onClick={() => moveImage(idx, "left")}
                  disabled={idx === 0}
                  className="bg-brand-grey hover:bg-white hover:text-black text-white p-1.5 rounded-full transition-colors disabled:opacity-30 disabled:hover:bg-brand-grey disabled:hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <div className="bg-black/50 px-2 py-0.5 rounded text-xs text-white">
                  {idx + 1}
                </div>
                <button
                  type="button"
                  onClick={() => moveImage(idx, "right")}
                  disabled={idx === currentImages.length - 1}
                  className="bg-brand-grey hover:bg-white hover:text-black text-white p-1.5 rounded-full transition-colors disabled:opacity-30 disabled:hover:bg-brand-grey disabled:hover:text-white"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Render New Files Preview */}
        {newFiles.map((file, idx) => (
          <div
            key={`new-${idx}`}
            className="group relative w-48 h-32 rounded-md overflow-hidden bg-brand-yellow/20 border-2 border-brand-yellow flex-shrink-0"
          >
            <img
              src={URL.createObjectURL(file)}
              alt="New upload"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute top-2 left-2 bg-brand-yellow text-black text-[10px] font-bold px-2 py-0.5 rounded-sm">
              NEW
            </div>

            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => deleteNewFile(idx)}
                  className="bg-red-500 hover:bg-red-600 text-white p-1.5 rounded-full transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
