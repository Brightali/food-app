import TopAdvert from "@/components/TopAdvert";
import CategorySection from "@/components/Category-section";
import RecentlyOrdered from "@/components/Recently-ordered";
import Marquee from "react-fast-marquee";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/Footer";

export default function TestSheet() {
  return (
    <>
      <TopAdvert />

      <section className="my-4 inner-frame">
        <div className="flex flex-col items-center text-center space-y-2 my-8">
          <h1 className="text-xl font-semibold md:text-2xl lg:text-4xl md:pt-2">
            Enjoy our wide selection of <br />
            snacks and meals.
          </h1>

          <div className="flex flex-col md:flex-row justify-center gap-3 items-center  w-full">
            <Input
              className="my-2 max-w-[500px] h-10 md:h-12"
              placeholder="what do you want to eat"
            />
            <Link href="/menu" className="flex flex-col sm:flex-row gap-3">
              <Button className="h-10 md:h-12">View Menu</Button>
            </Link>
          </div>
        </div>
        <CategorySection />
        {/* <RecentlyOrdered /> */}
      </section>

      <section className="bg-foreground ">
        <Marquee
          className="inner-frame text-background/15 font-semibold text-4xl md:text-5xl lg:text-[4.2rem] py-6 lg:py-10"
          speed={50}
        >
          ...ChopLife Leave Wahala for who get am!
        </Marquee>
      </section>

      <footer>
        <Footer />
      </footer>
    </>
  );
}
