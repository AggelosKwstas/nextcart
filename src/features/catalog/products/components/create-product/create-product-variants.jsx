"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, Trash2, Tag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

export default function CreateProductVariants() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "variants",
  });

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Tag className="size-4" />
          Size Variants & Stock
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => append({ size: "", stock: 0, sku: "" })}
        >
          <Plus className="mr-2 size-4" /> Add Variant
        </Button>
      </div>

      <div className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="relative p-4 border rounded-lg bg-muted/30 group transition-all hover:bg-muted/50"
          >
            {fields.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={() => remove(index)}
                className="absolute top-2 right-2 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="size-4" />
              </Button>
            )}

            <FieldGroup className="gap-3">
              <Field>
                <FieldLabel>Size</FieldLabel>
                <FieldContent>
                  <Input
                    placeholder="e.g. XL"
                    {...register(`variants.${index}.size`)}
                  />
                  <FieldError errors={[errors.variants?.[index]?.size]} />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>Stock</FieldLabel>
                <FieldContent>
                  <Input
                    type="number"
                    placeholder="0"
                    {...register(`variants.${index}.stock`, {
                      valueAsNumber: true,
                    })}
                  />
                  <FieldError errors={[errors.variants?.[index]?.stock]} />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>SKU</FieldLabel>
                <FieldContent>
                  <Input
                    placeholder="e.g. NK-BK-XL"
                    {...register(`variants.${index}.sku`)}
                  />
                  <FieldError errors={[errors.variants?.[index]?.sku]} />
                </FieldContent>
              </Field>
            </FieldGroup>
          </div>
        ))}
      </div>
    </div>
  );
}
