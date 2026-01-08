"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Image as ImageIcon } from "lucide-react";
import ImageUpload from "@/components/image-upload";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

export default function CreateProductImages() {
  const {
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-primary font-semibold">
        <ImageIcon className="size-4" />
        Product Images
      </div>

      <FieldGroup>
        <Field>
          <FieldLabel>Upload product images</FieldLabel>
          <FieldContent>
            <Controller
              name="images"
              control={control}
              render={({ field }) => (
                <ImageUpload
                  value={field.value?.filter((url) => url.trim() !== "") || []}
                  onChange={field.onChange}
                  multiple
                  folder="products"
                />
              )}
            />
            <FieldError errors={[errors.images]} />
          </FieldContent>
        </Field>
      </FieldGroup>
    </div>
  );
}
