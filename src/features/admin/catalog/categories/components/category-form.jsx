"use client";

import { useFormContext } from "react-hook-form";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldContent,
  FieldError,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Briefcase } from "lucide-react";

export default function CategoryForm() {
  const {
    register,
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
            <FieldLabel>Category Name</FieldLabel>
            <FieldContent>
              <Input
                placeholder="e.g. Men's, Women's, etc."
                {...register("name")}
              />
              <FieldError errors={[errors.name]} />
            </FieldContent>
          </Field>
        </FieldGroup>
      </div>
    </div>
  );
}
