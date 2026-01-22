import { Suspense } from "react";
import BrandFilterLoader from "./brand-filter-loader";
import Loader from "@/components/loader";

export default function BrandFilter() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <BrandFilterLoader />
      </Suspense>
    </>
  );
}
