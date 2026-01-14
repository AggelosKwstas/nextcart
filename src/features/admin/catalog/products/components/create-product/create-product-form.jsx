"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Package } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";
import CreateProductImages from "./create-product-images";
import CreateProductVariants from "./create-product-variants";
import { Gender } from "@/generated/prisma";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { slugify } from "@/features/admin/catalog/products/utils";

export default function CreateProductForm({ brands, categories }) {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext();

  const genderOptions = Object.values(Gender);
  const leafCategories = categories.filter((cat) => cat.parentId !== null);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Package className="size-4" />
          General Information
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Product Title</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. Nike Air Max"
                {...register("title")}
                onBlur={(e) => {
                  if (e.target.value) {
                    setValue("slug", slugify(e.target.value), {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }
                }}
              />
              <FieldError errors={[errors.title]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Product Slug</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. nike-air-max"
                disabled
                {...register("slug")}
              />
              <FieldError errors={[errors.slug]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Description</FieldLabel>
            <FieldContent>
              <Textarea
                placeholder="Describe the product features..."
                className="min-h-[100px]"
                {...register("description")}
              />
              <FieldError errors={[errors.description]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Brand</FieldLabel>
            <FieldContent>
              <Controller
                name="brandId"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a brand" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-80">
                      {brands.map((brand) => (
                        <SelectItem key={brand.id} value={brand.id}>
                          {brand.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Color</FieldLabel>
            <FieldContent>
              <Input placeholder="Black/White" {...register("color")} />
              <FieldError errors={[errors.color]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Category</FieldLabel>
            <FieldContent>
              <Controller
                name="categoryId"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-80">
                      {leafCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.category]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Gender</FieldLabel>
            <FieldContent>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a gender" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-80">
                      {genderOptions.map((gender) => (
                        <SelectItem key={gender} value={gender}>
                          {gender}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError errors={[errors.gender]} />
            </FieldContent>
          </Field>

          <Field>
            <FieldLabel>Price ($)</FieldLabel>
            <FieldContent>
              <Input
                type="number"
                step="0.01"
                placeholder="29.99"
                {...register("price")}
              />
              <FieldError errors={[errors.price]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </div>

      <Separator />

      <CreateProductImages />

      <Separator />

      <CreateProductVariants />
    </div>
  );
}
