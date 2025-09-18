import { useState } from "react";
import Navbar from "../components/Navbar";
import ProductList from "../components/ProductList";
import products from "../data/products";

function Home() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProductId, setSelectedProductId] = useState(null);

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find((item) => item.id === product.id);
      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh", // always full height
        width: "100%",      // always full width
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Navbar cart={cart} />

      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Search Bar */}
        <div style={{ margin: "20px 0" }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: "6px 10px", width: "200px" }}
          />
        </div>

        {/* Product List */}
        <ProductList
          products={filteredProducts}
          addToCart={addToCart}
          selectedProductId={selectedProductId}
          setSelectedProductId={setSelectedProductId}
        />
      </div>
    </div>
  );
}

export default Home;
