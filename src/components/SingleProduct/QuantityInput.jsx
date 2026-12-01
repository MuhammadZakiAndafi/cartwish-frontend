import { memo } from "react";
import "./QuantityInput.css";

const QuantityInput = ({
  quantity = 1,
  setQuantity,
  stock = 1,
  cartPage,
  productId,
}) => {
  return (
    <>
      <button
        className="quantity_input_button"
        disabled={quantity <= 1}
        onClick={() => {
          if (cartPage) {
            setQuantity("decrease", productId);
          } else {
            setQuantity?.(quantity - 1);
          }
        }}
      >
        -
      </button>
      <p className="quantity_input_count">{quantity}</p>
      <button
        className="quantity_input_button"
        disabled={quantity >= stock}
        onClick={() => {
          if (cartPage) {
            setQuantity("increase", productId);
          } else {
            setQuantity?.(quantity + 1);
          }
        }}
      >
        +
      </button>
    </>
  );
};

export default memo(QuantityInput);
