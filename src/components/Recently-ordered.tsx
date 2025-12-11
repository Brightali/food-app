"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const featuredItems = [
  {
    id: 1,
    name: "Signature Burger",

    price: 12.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Mains",
  },
  {
    id: 2,
    name: "Loaded Nachos",
    description:
      "Crispy tortilla chips topped with melted cheese, jalapeños, guacamole, and sour cream",
    price: 9.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Snacks",
  },
  {
    id: 3,
    name: "Chicken Wings",
    description:
      "Crispy wings tossed in your choice of sauce: BBQ, Buffalo, or Honey Garlic",
    price: 10.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Appetizers",
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    description:
      "Warm chocolate brownie topped with vanilla ice cream, chocolate sauce, and whipped cream",
    price: 7.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Desserts",
  },
  {
    id: 5,
    name: "Signature Burger",
    description:
      "Our famous burger with special sauce, lettuce, cheese, pickles, onions on a sesame seed bun",
    price: 12.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Mains",
  },
  {
    id: 6,
    name: "Loaded Nachos",
    description:
      "Crispy tortilla chips topped with melted cheese, jalapeños, guacamole, and sour cream",
    price: 9.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Snacks",
  },
  {
    id: 7,
    name: "Chicken Wings",
    description:
      "Crispy wings tossed in your choice of sauce: BBQ, Buffalo, or Honey Garlic",
    price: 10.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Appetizers",
  },
  {
    id: 8,
    name: "Chocolate Brownie ",
    description:
      "Warm chocolate brownie topped with vanilla ice cream, chocolate sauce, and whipped cream",
    price: 7.99,
    image: "/placeholder.svg?height=200&width=300",
    category: "Desserts",
  },
];

export default function RecentlyOrdered() {
  return (
    <div className="mt-2 mb-8">
      <h2 className="text-xl font-semibold tracking-tight mb-4">
        Recently Ordered
      </h2>

      <Swiper
        freeMode={true}
        spaceBetween={5}
        slidesPerView={1}
        loop={true}
        breakpoints={{
          290: {
            slidesPerView: 2,
            spaceBetween: 120,
          },
          370: {
            slidesPerView: 2,
            spaceBetween: 50,
          },
          400: {
            slidesPerView: 2,
            spaceBetween: 50,
          },
          430: {
            slidesPerView: 3,
            spaceBetween: 200,
          },

          550: {
            slidesPerView: 3,
            spaceBetween: 50,
          },
          644: {
            slidesPerView: 3,
            spaceBetween: 100,
          },
          768: {
            slidesPerView: 4,
            spaceBetween: 100,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 100,
          },
          1280: {
            slidesPerView: 6,
            spaceBetween: 80,
          },
          1536: {
            slidesPerView: 7,
            spaceBetween: 100,
          },
        }}
      >
        {featuredItems.map((item, index) => (
          <SwiperSlide key={item.id}>
            <Card className=" overflow-hidden w-48 p-1 border-foreground/10 border-1  gap-2">
              <div className="relative overflow-hidden rounded-lg h-24 bg-foreground">
                {/* <Image
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  fill
                  className="object-cover"
                /> */}

                <div className="absolute z-10 top-2 right-2 bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded">
                  {item.category}
                </div>
              </div>

              <CardContent className="text-sm m-0 px-1">
                <div>
                  <h3 className="font-bold">{item.name}</h3>
                </div>
              </CardContent>

              <CardFooter className=" m-0 px-1  flex justify-between gap-2">
                <span className="font-bold text-primary">
                  NGN{item.price.toFixed(2)}
                </span>
                <Button className="h-6 w-6 p-0 rounded-full ">
                  <Plus strokeWidth={3} className="w-5 h-5" />
                </Button>
              </CardFooter>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
