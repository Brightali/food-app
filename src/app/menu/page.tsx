"use client";
import { useState } from "react";
import {} from "@/adapters/store/cartStore";
import Image from "next/image";
import { useCart } from "@/adapters/store/cartStore";
import { SearchBar } from "@/components/search-bar";
import { MenuCategories } from "@/components/menu-categories";
import { MenuGrid } from "@/components/menu-grid";
import { Cart } from "@/components/Cart";
import { useMenuStore } from "@/adapters/store/menuStore";

const page = () => {
  const { isCartOpen } = useCart();

  const { foodSearchQuery, setFoodSearchQuery } = useMenuStore();

  return (
    <main className="min-h-screen bg-background">
      <div className="inner-frame flex gap-6 ">
        <div className="flex-1">
          <SearchBar value={foodSearchQuery} onChange={setFoodSearchQuery} />

          <MenuCategories />

          <MenuGrid />
        </div>

        {isCartOpen && (
          <div className="w-80">
            <Cart />
          </div>
        )}
      </div>
    </main>
  );
};

// const page = () => {
//   const { addToCart, removeFromCart, currency } = useCart();
//   return (
//     <div>
//       <div className="min-h-[50vh] w-full bg-foreground"></div>

//       <div className="inner-frame my-14">
//         {/* {foodMenu.map((menu, index) => ())} */}

//         {foodMenu.map((menu, index) => (
//           <div key={index} className=" py-10">
//             <h2 className="text-3xl text-center font-thin mb-4 uppercase">
//               {menu.category}
//             </h2>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
//               {menu.items.map((item, index) => (
//                 <div
//                   key={index}
//                   className="text-secondary-foreground border-b border-dashed py-6 px-2 flex justify-between items-center"
//                 >
//                   <div className="flex items-center gap-2">
//                     <Image
//                       src={item.image}
//                       alt={item.name}
//                       width={100}
//                       height={100}
//                       className="rounded-full"
//                     />
//                     <div>
//                       <p className="text-lg font-semibold"> {item.name}</p>
//                       <p>
//                         {currency}
//                         {item.price}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="font-medium">
//                     <Button
//                       size={"sm"}
//                       className=""
//                       onClick={() => addToCart(item)}
//                     >
//                       Select
//                     </Button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

export default page;
