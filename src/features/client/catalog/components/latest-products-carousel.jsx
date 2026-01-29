import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { getLatestProducts } from "@/features/client/catalog/api/queries";
import { CarouselProductCard } from "./carousel-product-card";

export default async function LatestProductsCarousel() {
  const latestProducts = await getLatestProducts();

  return (
    <div className="w-full py-8">
      <h2 className="text-2xl font-semibold mb-6">Latest Drops</h2>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {latestProducts.map((product, index) => (
            <CarouselItem
              key={index}
              className="pl-4 basis-[85%] xs:basis-[70%] sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
            >
              <CarouselProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden lg:block">
          <CarouselPrevious className="left-4 bg-background/80 backdrop-blur-sm border-0 shadow-md" />
          <CarouselNext className="right-4 bg-background/80 backdrop-blur-sm border-0 shadow-md" />
        </div>
      </Carousel>
    </div>
  );
}
