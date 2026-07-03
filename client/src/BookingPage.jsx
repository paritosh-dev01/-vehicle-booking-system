import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "./api";

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [customerName, setCustomerName] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [myBookings, setMyBookings] = useState([]);
  useEffect(() => {
    API.get("/api/vehicles")
      .then((res) => setVehicles(res.data))
      .catch((err) => console.log(err));
  }, []);

  const bookVehicle = (vehicleId) => {
    if (!customerName) {
      setMessage("Enter name first");
      return;
    }

    API.post("/api/bookings", {
      customerName,
      vehicleId,
      startDate: new Date().toISOString().split("T")[0],
    })
      .then(() => setMessage("Booking Successful"))
      .catch(() => setMessage("Booking Failed"));
  };
  const getMyBookings = () => {
  if (!customerName) {
    setMessage("Enter your name first");
    return;
  }

  API.get(`/api/bookings/user/${customerName}`)
    .then((res) => setMyBookings(res.data))
    .catch(() => setMessage("Unable to fetch bookings"));
};
const filteredVehicles = vehicles.filter((v) => {
  const matchSearch = v.name
    .toLowerCase()
    .includes(search.toLowerCase());

  const matchType =
    filterType === "All" || v.type === filterType;

  return matchSearch && matchType;
});
  return (
    <div
  style={{
    padding: "20px",
    maxWidth: "900px",
    margin: "auto",
    fontFamily: "Arial",
  }}
>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
  🚗 Vehicle Booking System
</h1>
<div style={{ textAlign: "center", marginBottom: "20px" }}>
  <Link to="/login">
    <button
      style={{
        padding: "10px 20px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
      }}
    >
      🔐 Admin Login
    </button>
  </Link>
</div>

      {/* NAME INPUT */}
      <input
        placeholder="Enter Your Name"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        style={{
  padding: "12px",
  marginBottom: "10px",
  fontSize: "16px",
}}
      />

      {message && (
  <p
    style={{
      background: "#e8f5e9",
      color: "#2e7d32",
      padding: "10px",
      borderRadius: "6px",
      marginTop: "10px",
      marginBottom: "15px",
      fontWeight: "bold",
    }}
  >
    {message}
  </p>
)}
      <button
  onClick={getMyBookings}
  style={{
    marginLeft: "10px",
    padding: "8px 12px",
  }}
>
  My Bookings
</button>
      <input
  type="text"
  placeholder="Search Vehicle..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
  marginLeft: "10px",
  padding: "12px 20px",
  fontSize: "16px",
}}
/>
<select
  value={filterType}
  onChange={(e) => setFilterType(e.target.value)}
  style={{
  padding: "12px",
  marginBottom: "10px",
  marginLeft: "10px",
  fontSize: "16px",
}}
>
  <option value="All">All</option>
  <option value="Car">Car</option>
  <option value="SUV">SUV</option>
  <option value="Bike">Bike</option>
  <option value="Scooter">Scooter</option>
</select>
{myBookings.length > 0 && (
  <div style={{ marginTop: "20px", marginBottom: "20px" }}>
    <h2>📖 My Booking History</h2>
    {myBookings.map((b) => (
  <div
    key={b._id}
    style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px 0",
    }}
  >
    <p><b>Vehicle:</b> {b.vehicleId?.name}</p>
    <p><b>Type:</b> {b.vehicleId?.type}</p>
    <p><b>Date:</b> {b.startDate}</p>
    <p><b>Status:</b> {b.status}</p>
  </div>
))}
  </div>
)}

      <h2>Available Vehicles</h2>

      {filteredVehicles.length === 0 ? (
        <p style={{ color: "gray", fontStyle: "italic" }}>
  🚫 No vehicles found. Try different search or filter.
</p>
      ) : (
        filteredVehicles.map((v) => (
          <div
  style={{
  border: "1px solid #e5e5e5",
  padding: "25px",
  margin: "20px auto",
  borderRadius: "15px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.12)",
  backgroundColor: "#fff",
  maxWidth: "700px",
  textAlign: "center",
}}
>
            <h3
  style={{
    color: "#1976d2",
    fontSize: "30px",
    marginBottom: "15px",
  }}
>
  {v.name}
</h3>
            <p>Type: {v.type}</p>
            <p>Price: ₹{v.pricePerDay}</p>

            <button
  onClick={() => bookVehicle(v._id)}
  disabled={!v.available}
  style={{
    backgroundColor: v.available ? "green" : "gray",
    color: "white",
    padding: "12px 22px",
    fontSize: "16px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "5px",
    cursor: v.available ? "pointer" : "not-allowed",
  }}
>
  {v.available ? "Book Now" : "Booked"}
</button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;