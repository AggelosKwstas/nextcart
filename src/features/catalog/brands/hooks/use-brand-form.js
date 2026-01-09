import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BrandSchema } from "@/features/catalog/brands/schema/brand-schema";

export const useBrandForm = (initialData) => {
  const form = useForm({
    resolver: zodResolver(BrandSchema),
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
