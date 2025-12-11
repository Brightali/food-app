"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { foodMenu } from "@/mockApi/foodItems";
import { ChevronRight } from "lucide-react";
import { useMenuStore } from "@/adapters/store/menuStore";

export default function CategorySection() {
  const { setMenuCategory } = useMenuStore();

  return (
    <div className="my-12">
      <div className="flex items-center justify-between mb-6 ">
        <h2 className="text-xl font-semibold tracking-tight ">
          Discover our Menu
        </h2>
        <Link
          href="/menu"
          className="flex items-center text-sm font-medium text-primary"
        >
          View All
          <ChevronRight className="ml-1 h-4 w-4" />
        </Link>
      </div>

      <Swiper
        freeMode={true}
        slidesPerView={1}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 40,
          },
          560: {
            slidesPerView: 3,
            spaceBetween: 150,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 150,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 100,
          },
          1280: {
            slidesPerView: 5,
            spaceBetween: 100,
          },
          1536: {
            slidesPerView: 6,
            spaceBetween: 100,
          },
        }}
      >
        {foodMenu.map((item) => (
          <SwiperSlide key={item.category}>
            <Card className=" transition-all w-48 shadow-none border-foreground/20">
              <div className="flex">
                {/* <Image
                  src={item.image || "/placeholder.svg"}
                  alt={`photo`}
                  fill
                  className="object-cover"
                /> */}
                {/* <div className="h-8 w-8 bg-foreground"></div> */}
                <CardContent>
                  <Link
                    href={`/menu`}
                    onClick={() => setMenuCategory(item.category)}
                  >
                    <h3 className="font-medium uppercase">{item.category}</h3>
                  </Link>
                  <p className="text-xs text-muted-foreground">
                    {item.items.length} items
                  </p>
                </CardContent>
              </div>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
