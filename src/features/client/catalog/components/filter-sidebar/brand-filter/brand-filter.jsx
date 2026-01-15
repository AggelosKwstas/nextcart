import { Suspense } from "react";
import BrandFilterLoader from "./brand-filter-loader";
import FilterLoading from "./filter-loading";

export default function BrandFilter() {
  return (
    <>
      <Suspense fallback={<FilterLoading />}>
        <BrandFilterLoader />
      </Suspense>
    </>
  );
}
