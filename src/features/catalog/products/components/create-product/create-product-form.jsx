"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { CreateProductSchema } from "./create-product-schema";
import CreateProductImages from "./create-product-images";
import CreateProductVariants from "./create-product-variants";

export default function CreateProductForm() {
  const form = useForm({
    resolver: zodResolver(CreateProductSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      brand: "",
      category: "",
      gender: "",
      color: "",
      images: [""],
      variants: [{ size: "", stock: 0, sku: "" }],
    },
  });

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <FormProvider {...form}>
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
                <Input placeholder="e.g. Nike Air Max" {...register("title")} />
                <FieldError errors={[errors.title]} />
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
                <Input placeholder="Nike" {...register("brand")} />
                <FieldError errors={[errors.brand]} />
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
                <Input placeholder="Shoes" {...register("category")} />
                <FieldError errors={[errors.category]} />
              </FieldContent>
            </Field>

            <Field>
              <FieldLabel>Gender</FieldLabel>
              <FieldContent>
                <Input placeholder="Men" {...register("gender")} />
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
    </FormProvider>
  );
}
