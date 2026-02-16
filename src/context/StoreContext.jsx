import { createContext, useEffect, useMemo } from "react";
import React, { useState } from 'react';
import { food_list } from "../assets/frontend_assets/assets";

export const StoreContext = createContext(null);


const StoreContextProvider = (props) => {
    const [cartItems, setCartItems] = useState({});

    const addToCart = (itemId) => {
        if (!cartItems[itemId]) {
            setCartItems((prevItems) => ({
                ...prevItems,
                [itemId]: 1
            }));
        }
        else {
            setCartItems((prevItems) => ({
                ...prevItems,
                [itemId]: prevItems[itemId] + 1
            }));
        }
    }
    const removeFromCart = (itemId) => {
        setCartItems((prevItems) => ({
            ...prevItems,
            [itemId]: prevItems[itemId] - 1
        }));
    }


    const TotalCost = useMemo(() => {
        let total = 0;

        for (const itemId in cartItems) {
            if (cartItems[itemId] > 0) {
                const itemInfo = food_list.find((product) => product._id === itemId);
                if (itemInfo) {
                    total += itemInfo.price * cartItems[itemId];
                }
            }
        }

        return total;
    }, [cartItems, food_list]); // recompute only when cartItems or food_list changes


    const ContextValue = {
        cartItems,
        addToCart,
        removeFromCart,
        food_list,
        TotalCost
    }
    return (
        <StoreContext.Provider value={ContextValue}>
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;