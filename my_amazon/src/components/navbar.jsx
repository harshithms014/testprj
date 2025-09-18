import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ cart }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("user"); // clear user
    navigate("/"); // navigate to home
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 30px",
        background: "#eee",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <h3 style={{ margin: 0 }}>🚗🏍️Ride Replica</h3>

      <div>
        <span style={{ marginRight: "20px", fontWeight: "bold" }}>
          🛒 Cart: {totalItems}
        </span>
        <button
          onClick={handleLogout}
          style={{
            padding: "6px 12px",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
