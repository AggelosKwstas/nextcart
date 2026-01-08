"use client";

import { CldUploadWidget } from "next-cloudinary";
import { Button } from "@/components/ui/button";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";

/**
 * Cloudinary Image Upload Component
 *
 * @param {Object} props
 * @param {string|string[]} props.value - Current image URL(s)
 * @param {function} props.onChange - Callback when image(s) change
 * @param {boolean} props.multiple - Allow multiple uploads (default: false)
 * @param {string} props.folder - Cloudinary folder to upload to
 */
export default function ImageUpload({
  value,
  onChange,
  multiple = false,
  folder = "nextcart",
}) {
  // Normalize value to array for consistent handling
  const images = multiple
    ? Array.isArray(value)
      ? value
      : value
      ? [value]
      : []
    : value
    ? [value]
    : [];

  const handleUpload = (result) => {
    const url = result.info.secure_url;

    if (multiple) {
      onChange([...images, url]);
    } else {
      onChange(url);
    }
  };

  const handleRemove = (urlToRemove) => {
    if (multiple) {
      onChange(images.filter((url) => url !== urlToRemove));
    } else {
      onChange("");
    }
  };

  return (
    <div className="space-y-4">
      {/* Image Preview(s) */}
      {images.length > 0 && (
        <div className="flex flex-wrap gap-4">
          {images.map((url) => (
            <div
              key={url}
              className="relative group rounded-lg overflow-hidden border bg-muted"
            >
              <Image
                src={url}
                alt="Uploaded image"
                width={150}
                height={150}
                className="object-cover w-[150px] h-[150px]"
              />
              <button
                type="button"
                onClick={() => handleRemove(url)}
                className="absolute top-2 right-2 p-1 rounded-full bg-destructive text-destructive-foreground opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      <CldUploadWidget
        uploadPreset="nextcart_unsigned"
        options={{
          folder,
          multiple,
          maxFiles: multiple ? 10 : 1,
          resourceType: "image",
        }}
        onSuccess={handleUpload}
      >
        {({ open }) => (
          <Button
            type="button"
            variant="outline"
            onClick={() => open()}
            className="w-full"
          >
            <ImagePlus className="size-4 mr-2" />
            {multiple ? "Add Images" : "Upload Image"}
          </Button>
        )}
      </CldUploadWidget>
    </div>
  );
}
