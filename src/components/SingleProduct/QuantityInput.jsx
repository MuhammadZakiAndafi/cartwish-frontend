import "./QuantityInput.css";

const QuantityInput = ({ quantity = 1, setQuantity, stock = 1 }) => {
  return (
    <>
      <button
        className="quantity_input_button"
        disabled={quantity <= 1}
        onClick={() => setQuantity?.(quantity - 1)}
      >
        -
      </button>
      <p className="quantity_input_count">{quantity}</p>
      <button
        className="quantity_input_button"
        disabled={quantity >= stock}
        onClick={() => setQuantity?.(quantity + 1)}
      >
        +
      </button>
    </>
  );
};

export default QuantityInput;
