// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [role, setRole] = useState("buyer");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (role === "buyer") {
      navigate("/buyer");
    } else {
      navigate("/seller");
    }
  };

  return (
    <div className="section">
      <h1 className="section-title serif">Login</h1>

      <select
        className="form-input"
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="buyer">Login as Buyer</option>
        <option value="seller">Login as Seller</option>
      </select>

      <br /><br />

      <button className="btn-primary" onClick={handleLogin}>
        Continue
      </button>
    </div>
  );
}