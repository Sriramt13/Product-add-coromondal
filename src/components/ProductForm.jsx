function ProductForm({
  productName,
  setProductName,
  price,
  setPrice,
  products,
  setProducts,
}) {
  const handleAddProduct = () => {
    if (!productName || !price) {
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: productName,
      price: Number(price),
    };

    setProducts([...products, newProduct]);

    setProductName("");
    setPrice("");
  };

  return (
    <div className="form-section">
      <h2>Add Product</h2>

      <input
        type="text"
        placeholder="Product Name"
        value={productName}
        onChange={(e) =>
          setProductName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) =>
          setPrice(e.target.value)
        }
      />

      <button onClick={handleAddProduct}>
        Add Product
      </button>
    </div>
  );
}

export default ProductForm;