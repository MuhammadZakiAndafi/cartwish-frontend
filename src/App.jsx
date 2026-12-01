import { useEffect, useMemo, useReducer, useState } from "react";
import { ToastContainer, toast } from "react-toastify";

import "./App.css";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar/Navbar";
import Routing from "./components/Routing/Routing";
import { getJwt, getUser, logout } from "./Services/userServices";
import setAuthToken from "./components/utils/setAuthToken";
import UserContext from "./contexts/UserContext";
import CartContext from "./contexts/CartContext";
import cartReducer from "./reducers/cartReducer";
import useData from "./hooks/useData";
import useAddToCart from "./hooks/cart/useAddToCart";
import useRemoveFromCart from "./hooks/cart/useRemoveFromCart";
import useUpdateCart from "./hooks/cart/useUpdateCart";

setAuthToken(getJwt());

const App = () => {
  const [user] = useState(() => {
    const jwtUser = getUser();
    if (!jwtUser || Date.now() >= jwtUser.exp * 1000) {
      return null;
    }
    return jwtUser;
  });
  const [cart, dispatchCart] = useReducer(cartReducer, []);
  const { data: cartData, refetch } = useData(
    "/cart",
    null,
    ["cart"],
    undefined,
    Boolean(user),
  );
  const addToCartMutation = useAddToCart();
  const removeFromCartMutation = useRemoveFromCart();
  const updateCartMutation = useUpdateCart();

  useEffect(() => {
    const jwtUser = getUser();
    if (jwtUser && Date.now() >= jwtUser.exp * 1000) {
      logout();
      location.reload();
    }
  }, []);

  useEffect(() => {
    if (cartData) {
      dispatchCart({ type: "GET_CART", payload: { products: cartData } });
    }
  }, [cartData]);

  useEffect(() => {
    if (user) {
      refetch({ cancelRefetch: false });
    }
  }, [user, refetch]);

  const addToCart = (product, quantity) => {
    dispatchCart({
      type: "ADD_TO_CART",
      payload: { product, quantity },
    });

    addToCartMutation.mutate(
      { id: product._id, quantity },
      {
        onSuccess: () => {
          toast.success("Product Added Successfully!");
        },
        onError: () => {
          toast.error("Failed to add product!");
          dispatchCart({ type: "REVERT_CART", payload: { cart } });
        },
      },
    );
  };

  const removeFromCart = (id) => {
    dispatchCart({ type: "REMOVE_FROM_CART", payload: { id } });

    removeFromCartMutation.mutate(
      { id },
      {
        onError: () => {
          toast.error("Something went wrong!");
          dispatchCart({ type: "REVERT_CART", payload: { cart } });
        },
      },
    );
  };

  const updateCart = (type, id) => {
    if (type !== "increase" && type !== "decrease") return;

    const updatedCart = [...cart];
    const productIndex = updatedCart.findIndex(
      (item) => item.product._id === id,
    );

    if (productIndex === -1) return;

    const delta = type === "increase" ? 1 : -1;
    updatedCart[productIndex] = {
      ...updatedCart[productIndex],
      quantity: updatedCart[productIndex].quantity + delta,
    };

    dispatchCart({ type: "GET_CART", payload: { products: updatedCart } });

    updateCartMutation.mutate(
      { id, type },
      {
        onError: () => {
          toast.error("Something went wrong!");
          dispatchCart({ type: "REVERT_CART", payload: { cart } });
        },
      },
    );
  };

  const cartContextValue = useMemo(
    () => ({ cart, addToCart, removeFromCart, updateCart, dispatchCart }),
    [cart, addToCart, removeFromCart, updateCart],
  );

  return (
    <UserContext.Provider value={user}>
      <CartContext.Provider value={cartContextValue}>
        <div className="app">
          <Navbar />
          <main>
            <ToastContainer position="bottom-right" />
            <Routing />
          </main>
        </div>
      </CartContext.Provider>
    </UserContext.Provider>
  );
};

export default App;
