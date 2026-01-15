import { Suspense } from "react";
import ColorFilterLoader from "./color-filter-loader";
import ColorLoading from "./color-loading";

export default function ColorFilter() {
  return (
    <>
      <Suspense fallback={<ColorLoading />}>
        <ColorFilterLoader />
      </Suspense>
    </>
  );
}
