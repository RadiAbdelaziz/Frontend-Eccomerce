import { createContext, useContext } from "react";
import { useState } from "react";
const ShoppingCartContext = createContext();

const ShoppingCartProvider = ({ children }) => {
  const [cartItem, setCartItem] = useState([]);
  // Get Quantity Of Items
  const getItemQuantity = (id) => {
    return cartItem.find((item) => item.id === id)?.quantity || 0;
  };

  // Increase items
  const increaseItemQuantity = (id) => {
    setCartItem((currentItems) => {
      if (currentItems.find((item) => item.id === id) == null) {
        return [...currentItems, { id ,quantity: 1 }];
      } else {
        return currentItems.map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity + 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  // decrease items
  const decreaseItemQuantity = (id) => {
    setCartItem((currentItems) => {
      if (currentItems.find((item) => item.id === id) == null) {
        return currentItems.filter((item) => item.id !== id);
      } else {
        return currentItems.map((item) => {
          if (item.id === id) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            return item;
          }
        });
      }
    });
  };

  // Remove Items
  const removeItem = (id) => {
    setCartItem((currentItems) =>
      currentItems.filter((item) => item.id !== id)
    );
  };
  const cartQuantity = cartItem.reduce((quantity , item) => item.quantity + quantity , 0)
  return (
    <ShoppingCartContext.Provider
      value={{
        cartItem,
        getItemQuantity,
        increaseItemQuantity,
        decreaseItemQuantity,
        removeItem,
        cartQuantity
      }}
    >
      {children}
      
    </ShoppingCartContext.Provider>
  );
};
export default ShoppingCartProvider;

export const useShoppingCart = () => {
  return useContext(ShoppingCartContext);
};
