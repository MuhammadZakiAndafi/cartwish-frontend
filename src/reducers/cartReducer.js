const cartReducer = (cart, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const updatedCart = [...cart];
      const { product, quantity } = action.payload;
      const productIndex = updatedCart.findIndex(
        (item) => item.product._id === product._id,
      );

      if (productIndex === -1) {
        updatedCart.push({ product, quantity });
      } else {
        updatedCart[productIndex] = {
          ...updatedCart[productIndex],
          quantity: updatedCart[productIndex].quantity + quantity,
        };
      }

      return updatedCart;
    }

    case "GET_CART":
      return action.payload.products;

    case "REVERT_CART":
      return action.payload.cart;

    case "REMOVE_FROM_CART":
      return cart.filter((item) => item.product._id !== action.payload.id);

    default:
      return cart;
  }
};

export default cartReducer;
