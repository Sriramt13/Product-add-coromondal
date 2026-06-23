function Cart({
  cart,
  removeFromCart,
  total,
}) {
return (
  <div className="cart-section">
    <h2>Cart Items</h2>

    <div className="card-container">
      {cart.map((item) => (
        <div className="card" key={item.id}>
          <h3>{item.name}</h3>

          <p>₹{item.price}</p>

          <button
            onClick={() =>
              removeFromCart(item.id)
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>

    <h2 className="total">
      Total: ₹{total}
    </h2>
  </div>
);
}

export default Cart;