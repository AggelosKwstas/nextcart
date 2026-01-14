"use client";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";
import { usePathname } from "next/navigation";

export default function AppBreadcrumb() {
  const pathname = usePathname();
  const allSegments = pathname.split("/").filter((v) => v);
  const skipCount = 2;
  const displaySegments = allSegments.slice(skipCount);
  const prefix = allSegments.slice(0, skipCount).join("/");
  const isStart = allSegments.length === 2;

  return (
    !isStart && (
      <Breadcrumb className="max-w-6xl mx-auto w-full">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/client/catalog">Catalog</BreadcrumbLink>
          </BreadcrumbItem>

          {displaySegments.map((route, index) => {
            const isLast = index === displaySegments.length - 1;
            const href = `/${prefix}/${displaySegments
              .slice(0, index + 1)
              .join("/")}`;

            return (
              <React.Fragment key={href}>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  {isLast ? (
                    <BreadcrumbPage className="capitalize">
                      {route.replace(/-/g, " ")}
                    </BreadcrumbPage>
                  ) : (
                    <BreadcrumbLink href={href} className="capitalize">
                      {route.replace(/-/g, " ")}
                    </BreadcrumbLink>
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            );
          })}
        </BreadcrumbList>
      </Breadcrumb>
    )
  );
}
