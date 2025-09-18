import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/home.jsx";
import Login from "./pages/login.jsx";

function App() {
  const user = localStorage.getItem("user");

  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route
        path="/home"
        element={user ? <Home /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default App;
