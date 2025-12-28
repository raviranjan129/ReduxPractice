import React from "react";
import { useDispatch, useSelector } from "react-redux";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Nav from "@/components/Nav";
import { decreaseQty, increaseQty } from "@/features/Cartslice";

const Cart = () => {

  const dispatch = useDispatch();
  const { items, totalAmount } = useSelector(state => state.cart);

  if (items.length === 0) {
    return (
      <>
        <Nav />
        <p className="text-center mt-10 text-lg">🛒 Your cart is empty</p>
      </>
    );
  }

  return (
    <>
      <Nav />

      <div className="max-w-4xl mx-auto p-4 space-y-4">

        {items.map(item => (
          <Card key={item.id} className="flex gap-4 p-4 items-center">

            
            <img
              src={item.image}
              alt={item.title}
              className="h-20 w-20 object-contain"
            />

            {/* Title & price */}
            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-sm text-gray-500">
                ₹ {item.price} × {item.quantity}
              </p>
            </div>

           
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                onClick={() => dispatch(decreaseQty(item.id))}
              >
                -
              </Button>

              <span className="w-6 text-center">{item.quantity}</span>

              <Button
                variant="outline"
                onClick={() => dispatch(increaseQty(item.id))}
              >
                +
              </Button>
            </div>

            
            <p className="font-semibold w-24 text-right">
              ₹ {item.totalPrice}
            </p>
          </Card>
        ))}

    
        <div className="flex justify-between text-xl font-semibold border-t pt-4">
          <span>Total Amount</span>
          <span>₹ {totalAmount}</span>
        </div>
      </div>
    </>
  );
};

export default Cart;
