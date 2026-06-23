function ProductList({ products, addToCart }) {
return (
  <div className="product-section">
    <h2>Product List</h2>

    <div className="card-container">
      {products.map((product) => (
        <div className="card" key={product.id}>
          <h3>{product.name}</h3>
          <p>₹{product.price}</p>

          <button
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>
        </div>
      ))}
    </div>
  </div>
  );
}

export default ProductList;