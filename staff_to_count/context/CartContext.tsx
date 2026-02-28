import { prepareServerlessUrl } from "next/dist/server/base-server";
import React, { useState, useEffect } from "react";

export const CartContext = React.createContext([{}, () => {}]);

export const CartProvider = ({ children }: any) => {
    const [cart, setCart]: any = useState(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            let cartData = localStorage.getItem("next-cart");
            cartData = cartData !== null ? JSON.parse(cartData) : "";
            setCart(cartData);
        }
    }, []);

    return <CartContext.Provider value={[cart, setCart]}>{children}</CartContext.Provider>;
};
