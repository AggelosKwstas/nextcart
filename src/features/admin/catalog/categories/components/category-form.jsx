"use client";

import { useFormContext, Controller } from "react-hook-form";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Briefcase, Image as ImageIcon } from "lucide-react";
import { slugify } from "@/features/admin/catalog/categories/utils";
import ImageUpload from "@/components/image-upload";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCategoryContext } from "@/features/admin/catalog/categories/context/category-context";

export default function CategoryForm() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext();

  const { allCategories } = useCategoryContext();

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Briefcase className="size-4" />
          General Information
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Category Name</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. Men's, Women's, etc."
                {...register("name")}
                onBlur={(e) => {
                  if (e.target.value) {
                    setValue("slug", slugify(e.target.value), {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }
                }}
              />
              <FieldError errors={[errors.name]} />
            </FieldContent>
          </Field>
        </FieldGroup>

        <FieldGroup>
          <Field>
            <FieldLabel>Category Slug</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. mens, womens, etc."
                disabled
                {...register("slug")}
              />
              <FieldError errors={[errors.slug]} />
            </FieldContent>
          </Field>
        </FieldGroup>

        <Field>
          <FieldLabel>Parent Category</FieldLabel>
          <FieldContent>
            <Controller
              name="parentId"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a parent category" />
                  </SelectTrigger>
                  <SelectContent position="popper" className="max-h-80">
                    {allCategories.map(
                      (category) =>
                        !category.parentId && (
                          <SelectItem key={category.id} value={category.id}>
                            {category.name}
                          </SelectItem>
                        ),
                    )}
                  </SelectContent>
                </Select>
              )}
            />
          </FieldContent>
        </Field>
      </div>

      <Separator />

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <ImageIcon className="size-4" />
          Category Image
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Upload category image</FieldLabel>
            <FieldContent>
              <Controller
                name="image"
                control={control}
                render={({ field }) => (
                  <ImageUpload
                    value={field.value}
                    onChange={(urls) => field.onChange(urls)}
                    multiple={false}
                    folder="categories"
                  />
                )}
              />
              <FieldError errors={[errors.image]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </div>
    </div>
  );
}
