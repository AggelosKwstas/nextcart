"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

export default function CreateProductImages() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "images",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-primary font-semibold">
        <ImageIcon className="size-4" />
        Product Images
      </div>

      <FieldGroup>
        <div className="space-y-3">
          {fields.map((field, index) => (
            <Field key={field.id}>
              <FieldLabel className="text-xs text-muted-foreground uppercase tracking-wider">
                Image URL #{index + 1}
              </FieldLabel>
              <FieldContent className="flex-row gap-2">
                <Input
                  placeholder="https://..."
                  {...register(`images.${index}`)}
                />
                {fields.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    type="button"
                    onClick={() => remove(index)}
                    className="text-destructive shrink-0"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </FieldContent>
              <FieldError errors={[errors.images?.[index]]} />
            </Field>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => append("")}
            className="w-full border-dashed"
          >
            <Plus className="mr-2 size-4" /> Add Another Image
          </Button>
        </div>
      </FieldGroup>
    </div>
  );
}
