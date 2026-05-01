// src/pages/SellerDashboard.jsx
export default function SellerDashboard() {
  return (
    <div className="section">
      <h1 className="section-title serif">Seller Dashboard</h1>

      <input className="form-input" placeholder="Property Name" />
      <br /><br />

      <input className="form-input" placeholder="Price" />
      <br /><br />

      <button className="btn-primary">Add Property</button>
    </div>
  );
}