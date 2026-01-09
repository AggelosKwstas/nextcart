"use client";

import { useFormContext, Controller } from "react-hook-form";
import { Briefcase, Image as ImageIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import ImageUpload from "@/components/image-upload";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldError,
  FieldContent,
} from "@/components/ui/field";

export default function BrandForm() {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Briefcase className="size-4" />
          General Information
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Brand Name</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. Nike, Adidas, etc."
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </div>

      <Separator />

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <ImageIcon className="size-4" />
          Brand Logo
        </div>

        <FieldGroup>
          <Field>
            <FieldLabel>Upload brand logo</FieldLabel>
            <FieldContent>
              <Controller
                name="logo"
                control={control}
                render={({ field }) => (
                  <ImageUpload
                    value={field.value}
                    onChange={(urls) => field.onChange(urls)}
                    multiple={false}
                    folder="brands"
                  />
                )}
              />
              <FieldError errors={[errors.logo]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </div>
    </div>
  );
}
