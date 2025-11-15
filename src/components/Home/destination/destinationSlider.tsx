"use client";

import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { destinationData } from "@/data/data";
import Image from "next/image";

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 5,
    slidesToSlide: 1, // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 2,
    slidesToSlide: 1, // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1, // optional, default to 1.
  },
};

export function DestinationSlider() {
  return (
    <>
      <Carousel
        responsive={responsive}
        infinite={true}
        autoPlay={true}
        autoPlaySpeed={5000}
        keyBoardControl={true}
      >
        {destinationData.map((item) => (
          <div key={item.id} className="m-3 h-[500px]">
            <div className="relative h-[430px]">
              <div className="absolute inset-0 bg-black opacity-25 rounded-lg"></div>
              <Image
                src={item.image}
                alt={item.country}
                width={500}
                height={500}
                className="h-full w-full object-cover rounded-lg"
              />
            </div>
            <h1 className="absolute  left-5 text-black text-xl">
              {item.country}
            </h1>
            <p className="text-sm text-gray-600 absolute bottom-7 left-5">
              {item.travelers} Travelers
            </p>
          </div>
        ))}
      </Carousel>
    </>
  );
}
