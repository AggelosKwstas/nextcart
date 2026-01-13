import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreateBrandSchema,
  UpdateBrandSchema,
} from "@/features/admin/catalog/brands/schema/brand-schema";

export const useBrandForm = (initialData) => {
  const form = useForm({
    resolver: zodResolver(initialData ? UpdateBrandSchema : CreateBrandSchema),
    defaultValues: {
      name: "",
      ...initialData,
      logo: initialData?.logo?.length ? initialData.logo : [],
    },
  });

  return {
    form,
  };
};
