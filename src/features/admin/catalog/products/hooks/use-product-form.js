import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateProductSchema } from "../components/create-product/create-product-schema";

const DEFAULT_VALUES = {
  title: "",
  slug: "",
  description: "",
  price: 0,
  brandId: "",
  categoryId: "",
  gender: "",
  color: "",
  images: [],
  variants: [{ size: "", stock: 0, sku: "" }],
};

export function useProductForm(initialData) {
  return useForm({
    resolver: zodResolver(CreateProductSchema),
    defaultValues: {
      ...DEFAULT_VALUES,
      ...initialData,
      images: initialData?.images?.length ? initialData.images : [],
      variants: initialData?.variants?.length
        ? initialData.variants.map((v) => ({
            size: v.size,
            stock: v.stock,
            sku: v.sku,
          }))
        : [{ size: "", stock: 0, sku: "" }],
    },
  });
}
