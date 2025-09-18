import React from "react";

function ProductList({ products, addToCart, selectedProductId, setSelectedProductId }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: products.length > 0 ? "wrap" : "nowrap",
        justifyContent: "center",
        alignItems: products.length > 0 ? "flex-start" : "center",
        flexGrow: 1,
        width: "100%",
        minHeight: "100%", // fills remaining space
        boxSizing: "border-box",
        padding: "20px",
      }}
    >
      {products.length === 0 ? (
        <p
          style={{
            fontSize: "18px",
            color: "#888",
            textAlign: "center",
            width: "100%",
          }}
        >
          No products found.
        </p>
      ) : (
        products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "20px",
              width: "180px",
              height: "300px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              boxSizing: "border-box",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              width="150"
              style={{ cursor: "pointer", marginBottom: "10px" }}
              onClick={() =>
                setSelectedProductId(
                  selectedProductId === product.id ? null : product.id
                )
              }
            />
            <h4 style={{ margin: "5px 0" }}>{product.name}</h4>
            <h3 style={{ margin: "5px 0" }}>₹ {product.price}</h3>
            {selectedProductId === product.id && (
              <button
                onClick={() => addToCart(product)}
                style={{ marginTop: "10px", padding: "6px 12px", cursor: "pointer" }}
              >
                Add to Cart
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;
