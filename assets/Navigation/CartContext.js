// import { Children, createContext, useState } from "react";

// export const CartContext = createContext ();

// const CartProvider =({Children}) => {
//     const {carts,setcarts} =useState ([1,2,]);

//     const addToCart =(item) => {
//         const itemExist = carts.findIndex((cart) => cart.id ===
//     item.id);
//     if (itemExist ===-1){

//         setcarts([...carts,item]);

//     }
//     };

//     const value ={
//         carts,
//         // addToCart,
//     };
//     return <CartContext.Provider  value={value}>{Children}</CartContext.Provider>;
// };

import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);

      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }

      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};