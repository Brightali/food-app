"use client";

import {
  useCart,
  useCartSubTotal,
  useCartTotal,
  useTax,
} from "@/adapters/store/cartStore";
import { Trash2, ShoppingBag } from "lucide-react";
import { Button } from "./ui/button";
import { useEffect } from "react";

export const Cart = () => {
  const {
    cart,
    removeFromCart,
    reduceItemInCart,
    increaseItemInCart,
    isCartOpen,
    setIsCartOpen,
    currency,
  } = useCart();

  const tax = useTax();
  const subtotal = useCartSubTotal();
  const total = useCartTotal();

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div
      onClick={() => setIsCartOpen()}
      className={`fixed inset-0 bg-foreground/40 z-50
              flex items-center justify-center
              ${isCartOpen ? "" : "hidden pointer-events-none"}`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-card border border-border rounded-lg p-6 sticky top-24 h-fit max-w-[500px]  w-[80%] visual"
      >
        {cart.length === 0 ? (
          <p className="text-center text-muted-foreground py-8">
            Your cart is empty
          </p>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-6">
              <ShoppingBag className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-bold text-foreground">
                Order Summary
              </h2>
            </div>
            <div className="space-y-4 mb-6 max-h-96 overflow-y-auto no-scrollbar">
              {cart.map((item) => (
                <div key={item.id} className="bg-secondary/50 rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-foreground text-sm truncate flex-1">
                      {item.name}
                    </h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-destructive hover:text-destructive/80 p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => reduceItemInCart(item.id)}
                        className="w-6 h-6 bg-background rounded flex items-center justify-center hover:bg-border text-sm text-foreground"
                      >
                        −
                      </button>
                      <span className="w-6 text-center text-sm font-medium text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => increaseItemInCart(item.id)}
                        className="w-6 h-6 bg-background rounded flex items-center justify-center hover:bg-border text-sm text-foreground"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-semibold text-primary">
                      {currency}
                      {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
              <div className="space-y-3 border-t border-border pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">
                    {currency}
                    {subtotal.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Tax (7.5%)</span>
                  <span className="font-medium text-foreground">{tax}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-primary">
                    ${total.toFixed(2)}
                  </span>
                </div>
                <Button className="w-full h-12 text-base font-semibold rounded-lg mb-3">
                  Proceed to Checkout
                </Button>

                <Button
                  onClick={() => setIsCartOpen()}
                  variant="outline"
                  className="w-full h-12 text-base font-semibold rounded-lg bg-transparent"
                >
                  Continue Shopping
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-6">
                  Free delivery on orders over {currency}20,000
                </p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

//   return (
//     <>
//       <div
//         onClick={() => setIsOpen()}
//         className={`fixed inset-0 bg-foreground/40 z-50
//               flex items-center justify-center
//               ${isOpen ? "" : "hidden pointer-events-none"}`}
//       >
//         <div
//           onClick={(e) => e.stopPropagation()}
//           className="overflow-y-auto h-[85%] w-[90%] max-w-[700px]
//                p-6 bg-background rounded-3xl z-50 no-scrollbar"
//         >
//           {cart.length > 0 ? (
//             cart.map((item) => (
//               <div
//                 key={item.name}
//                 className="my-4 px-4 py-4 rounded-lg grid grid-row-2 shadow-[0_4px_8px_rgba(0,0,0,0.05)]"
//               >
//                 <div className="  flex justify-between items-center mb-2">
//                   <div className="flex items-center gap-2">
//                     <div className="w-16 h-16 bg-foreground/10   rounded-full overflow-hidden"></div>
//                     <div className="flex items-c flex-col gap-1">
//                       <h3 className="font-semibold text-text_color_black">
//                         {item.name}
//                       </h3>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => removeFromCart(item.id)}
//                     className="bg-transparent text-destructive"
//                   >
//                     <Trash2 className="w-5" />
//                   </button>
//                 </div>

//                 <div className="flex justify-between items-center gap-8">
//                   <p className=" max-w-[80%] text-text_color_grey">
//                     {currency} {item.price * item.quantity}
//                   </p>
//                   <div className="flex gap-2 text-background py-1 px-2 bg-destructive rounded-sm">
//                     <button
//                       onClick={() => reduceItemInCart(item.id)}
//                       className=" w-5 h-5 grid place-items-center rounded-sm"
//                     >
//                       <Minus className="stroke-2 w-4" />
//                     </button>
//                     <span className="">{item.quantity}</span>
//                     <button
//                       onClick={() => increaseItemInCart(item.id)}
//                       className=" w-5 h-5 grid place-items-center rounded-sm"
//                     >
//                       <Plus className="stroke-2 w-4" />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <p>opps there is no meal here</p>
//           )}
//           {/* <div>
//             <p>
//               <span> Subtotal:</span>
//               <span>
//                 {currency}
//                 {cart.reduce((sum, item) => {
//                   return sum + item.price * item.quantity;
//                 }, 0)}
//               </span>
//             </p>

//             <p>
//               <span>Delivery fee:</span>
//               <span>{}</span>
//             </p>
//             <p>
//               <span>Grand Total:</span>
//               <span>{}</span>
//             </p>
//           </div> */}
//           {/* Order Summary Sidebar */}
//           {cart.length > 0 && (
//             <div className="lg:col-span-1">
//               <div className="sticky top-24 bg-card rounded-lg border border-border p-6 shadow-sm">
//                 <h2 className="text-xl font-bold text-foreground mb-6">
//                   Order Summary
//                 </h2>

//                 <div className="space-y-4 mb-6">
//                   <div className="flex justify-between text-foreground">
//                     <span>Subtotal</span>
//                     <span>
//                       {currency}
//                       {subtotal}
//                     </span>
//                   </div>
//                   <div className="flex justify-between text-foreground">
//                     <span>Tax (7.5%)</span>
//                     <span>
//                       {currency}
//                       {tax}
//                     </span>
//                   </div>
//                   <div className="border-t border-border pt-4 flex justify-between items-center">
//                     <span className="text-lg font-bold text-foreground">
//                       Total
//                     </span>
//                     <span className="text-2xl font-bold text-primary">
//                       {currency}
//                       {total}
//                     </span>
//                   </div>
//                 </div>

//                 <Button className="w-full h-12 text-base font-semibold rounded-lg mb-3">
//                   Proceed to Checkout
//                 </Button>
//                 <Button
//                   variant="outline"
//                   className="w-full h-12 text-base font-semibold rounded-lg bg-transparent"
//                 >
//                   Continue Shopping
//                 </Button>

//                 <p className="text-xs text-muted-foreground text-center mt-6">
//                   Free delivery on orders over {currency}20,000
//                 </p>
//               </div>
//             </div>
//           )}
//           {/* <Button>Proceed to checkout</Button> */}
//         </div>
//       </div>
//       ;
//     </>
//   );
// };
