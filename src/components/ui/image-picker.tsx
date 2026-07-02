import { Camera, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

type ImagePickerProps = {
  value?: File;
  previewUrl?: string;
  onChange: (file?: File) => void;
  className?: string;
};

export function ImagePicker({
  value,
  previewUrl,
  onChange,
  className,
}: ImagePickerProps) {
  const [preview, setPreview] = useState<string>();

  useEffect(() => {
    if (!value) {
      setPreview(previewUrl);
      return;
    }

    const url = URL.createObjectURL(value);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [value, previewUrl]);

  return (
    <div className={className}>
      <label className="group relative flex aspect-square w-40 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-stroke transition hover:border-brand-yellow">
        {preview ? (
          <img src={preview} alt="" className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-2 text-gray-400">
            <Camera className="h-8 w-8" />
            <span className="text-xs">Upload Image</span>
          </div>
        )}

        <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/30" />

        <input
          hidden
          type="file"
          accept="image/*"
          onChange={(e) => onChange(e.target.files?.[0])}
        />
      </label>

      {preview && (
        <Button
          type="button"
          variant="destructive"
          size="icon"
          className="mt-2"
          onClick={() => onChange(undefined)}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
