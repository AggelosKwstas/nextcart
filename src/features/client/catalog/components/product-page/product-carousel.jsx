"use client";

import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { cn } from "@/lib/utils";

export default function ProductCarousel({ images }) {
  const [mainApi, setMainApi] = React.useState();
  const [thumbApi, setThumbApi] = React.useState();
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const onThumbClick = React.useCallback(
    (index) => {
      if (!mainApi || !thumbApi) return;
      mainApi.scrollTo(index);
    },
    [mainApi, thumbApi],
  );

  const onSelect = React.useCallback(() => {
    if (!mainApi || !thumbApi) return;
    setSelectedIndex(mainApi.selectedScrollSnap());
    thumbApi.scrollTo(mainApi.selectedScrollSnap());
  }, [mainApi, thumbApi]);

  React.useEffect(() => {
    if (!mainApi) return;
    onSelect();
    mainApi.on("select", onSelect);
    mainApi.on("reInit", onSelect);

    return () => {
      mainApi.off("select", onSelect);
      mainApi.off("reInit", onSelect);
    };
  }, [mainApi, onSelect]);

  return (
    <div className="flex flex-row gap-20 w-full container">
      <Carousel
        setApi={setThumbApi}
        opts={{
          align: "start",
          containScroll: "keepSnaps",
          dragFree: true,
        }}
        orientation="vertical"
        className="w-20 md:w-24"
      >
        <CarouselContent className="-mt-2 h-[400px] md:h-[500px]">
          {images.map((image, index) => (
            <CarouselItem key={index} className="pt-2 basis-1/4">
              <div
                onClick={() => onThumbClick(index)}
                className={cn(
                  "cursor-pointer relative aspect-square overflow-hidden rounded-md border-2 transition-all duration-200",
                  selectedIndex === index
                    ? "border-primary opacity-100 ring-2 ring-primary ring-offset-2"
                    : "border-muted opacity-60 hover:opacity-100 hover:border-muted-foreground",
                )}
              >
                <Image
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <Carousel setApi={setMainApi} className="flex-1">
        <CarouselContent>
          {images.map((image, index) => (
            <CarouselItem key={index}>
              <Card className="p-0!">
                <CardContent className="flex aspect-square items-center justify-center p-0!">
                  <Image
                    src={image}
                    alt={`Product image ${index + 1}`}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
