import React from "react";

function ProductList({ products, addToCart, selectedProductId, setSelectedProductId }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "20px",
        minHeight: "300px", // ensures container doesn't collapse
        paddingBottom: "40px",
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
              height: "300px",       // fixed height for alignment
              display: "flex",
              flexDirection: "column",
              alignItems: "center",   // center horizontally
              justifyContent: "center", // center vertically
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
