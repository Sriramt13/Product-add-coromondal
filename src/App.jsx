import { useState, useCallback, useMemo } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const addToCart = useCallback((product) => {
    setCart((prevCart) => [...prevCart, product]);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  }, []);

  const total = useMemo(() => {
    console.log("Calculating Total...");
    return cart.reduce(
      (sum, item) => sum + item.price,
      0
    );
  }, [cart]);

  return (
    <div>
      <h1>Shopping Cart Application</h1>

      <ProductForm
        productName={productName}
        setProductName={setProductName}
        price={price}
        setPrice={setPrice}
        products={products}
        setProducts={setProducts}
      />

      <ProductList
        products={products}
        addToCart={addToCart}
      />

      <Cart
        cart={cart}
        removeFromCart={removeFromCart}
        total={total}
      />
    </div>
  );
}

export default App;