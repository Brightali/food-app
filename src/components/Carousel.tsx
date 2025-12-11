"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import photo from "../../public/images/chopLifeWith3k.jpg";

const banners = [
  {
    id: 1,
    title: "Choplife",
    description: "Leave Wahala for who get am",
    image: photo,
    link: "",
    buttonText: "Order Now",
    color: "bg-orange-500",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((current + 1) % banners.length);
  const prev = () =>
    setCurrent((current - 1 + banners.length) % banners.length);

  //   useEffect(() => {
  //     const interval = setInterval(next, 5000);
  //     return () => clearInterval(interval);
  //   }, [current]);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {banners.map((banner) => (
          <div
            key={banner.id}
            className="relative w-full flex-shrink-0 h-[40vh]  lg:h-[30vh]"
          >
            <Image
              src={banner.image || "/placeholder.svg"}
              alt={banner.title}
              fill
              className="object-cover"
              priority
            />
            {/* <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white p-6 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-2">
                  {banner.title}
                </h2>
                <p className="text-lg md:text-xl mb-6">{banner.description}</p>

                <Button
                  size="lg"
                  className={banner.color + " text-white border-0"}
                >
                  <Link href="/menu">{banner.buttonText}</Link>
                </Button>
              </div>
            </div> */}
          </div>
        ))}
      </div>

      {/* <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 space-x-2">
        <Button
          variant="outline"
          size="icon"
          className=" bg-white/80 rounded-full h-10 w-10"
          onClick={prev}
        >
          <ChevronLeft className="h-6 w-6" />
          <span className="sr-only">Previous slide</span>
        </Button>
        <Button
          variant="outline"
          size="icon"
          className=" bg-white/80 rounded-full h-10 w-10"
          onClick={next}
        >
          <ChevronRight className="h-6 w-6" />
          <span className="sr-only">Next slide</span>
        </Button>
      </div> */}
    </div>
  );
}
