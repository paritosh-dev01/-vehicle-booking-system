import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "./api";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [name, setName] = useState("");
const [type, setType] = useState("Car");
const [price, setPrice] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    API.get("/api/admin/bookings")
      .then((res) => setBookings(res.data))
      .catch((err) => console.log(err));
      API.get("/api/vehicles")
  .then((res) => setVehicles(res.data))
  .catch((err) => console.log(err));
  }, []);

  const deleteBooking = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      await API.delete(`/api/admin/bookings/${id}`);
      setBookings((prev) => prev.filter((b) => b._id !== id));
    } catch (err) {
      console.log(err);
    }
  };
const deleteVehicle = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this vehicle?"
  );

  if (!confirmDelete) return;

  try {
    await API.delete(`/api/vehicles/${id}`);

    setVehicles((prev) => prev.filter((v) => v._id !== id));

    alert("Vehicle deleted successfully");
  } catch (err) {
    console.log(err);
    alert("Failed to delete vehicle");
  }
};
const toggleAvailability = async (id) => {
  try {
    const res = await API.put(`/api/vehicles/${id}/availability`);

    setVehicles((prev) =>
      prev.map((v) => (v._id === id ? res.data : v))
    );
  } catch (err) {
    console.log(err);
    alert("Failed to update availability");
  }
};
  const addVehicle = async () => {
  if (!name || !price) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await API.post("/api/vehicles", {
      name,
      type,
      pricePerDay: Number(price),
      available: true,
    });

    setVehicles((prev) => [...prev, res.data]);

    setName("");
    setType("Car");
    setPrice("");

    alert("Vehicle Added Successfully");
  } catch (err) {
    console.log(err);
    alert("Failed to add vehicle");
  }
};
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <div>
          <h1>🚗 Admin Dashboard</h1>
          <h3>Total Bookings: {bookings.length}</h3>
        </div>

        <button
          onClick={handleLogout}
          style={{
            background: "#333",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
      <h2>🚗 Manage Vehicles</h2>
      <div
  style={{
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
  }}
>
  <h3>Add New Vehicle</h3>

  <input
    type="text"
    placeholder="Vehicle Name"
    value={name}
    onChange={(e) => setName(e.target.value)}
    style={{ padding: "8px", marginRight: "10px", marginBottom: "10px" }}
  />

  <select
    value={type}
    onChange={(e) => setType(e.target.value)}
    style={{ padding: "8px", marginRight: "10px", marginBottom: "10px" }}
  >
    <option value="Car">Car</option>
    <option value="SUV">SUV</option>
    <option value="Bike">Bike</option>
    <option value="Scooter">Scooter</option>
  </select>

  <input
    type="number"
    placeholder="Price Per Day"
    value={price}
    onChange={(e) => setPrice(e.target.value)}
    style={{ padding: "8px", marginRight: "10px", marginBottom: "10px" }}
  />

  <button
  onClick={addVehicle}
  style={{
    background: "green",
    color: "white",
    padding: "8px 15px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  Add Vehicle
</button>
</div>

{vehicles.length === 0 ? (
  <p>No vehicles found</p>
) : (
  vehicles.map((v) => (
    <div
      key={v._id}
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "10px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <p><b>Name:</b> {v.name}</p>
      <p><b>Type:</b> {v.type}</p>
      <p><b>Price:</b> ₹{v.pricePerDay}</p>
      <input
  type="number"
  placeholder="New Price"
  value={v.newPrice || ""}
  onChange={(e) => {
    const value = e.target.value;
    setVehicles((prev) =>
      prev.map((item) =>
        item._id === v._id
          ? { ...item, newPrice: value }
          : item
      )
    );
  }}
  style={{
    padding: "5px",
    marginRight: "10px",
    width: "120px",
  }}
/>

<button
  onClick={async () => {
    try {
      await API.put(`/api/vehicles/${v._id}`, {
        pricePerDay: Number(v.newPrice),
      });

      setVehicles((prev) =>
        prev.map((item) =>
          item._id === v._id
            ? { ...item, pricePerDay: v.newPrice }
            : item
        )
      );

      alert("Price updated");
    } catch (err) {
      console.log(err);
      alert("Failed to update price");
    }
  }}
  style={{
    background: "blue",
    color: "white",
    padding: "5px 10px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  Update Price
</button>
      <p><b>Available:</b> {v.available ? "Yes" : "No"}</p>
      <button
  onClick={() => toggleAvailability(v._id)}
  style={{
    background: v.available ? "#ff9800" : "#4CAF50",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
    marginRight: "10px",
  }}
>
  {v.available ? "Make Unavailable" : "Make Available"}
</button>
      <button
  onClick={() => deleteVehicle(v._id)}
  style={{
    background: "red",
    color: "white",
    padding: "8px 12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  🗑 Delete Vehicle
</button>
    </div>
  ))
)}

      {/* BOOKINGS */}
      {bookings.length === 0 ? (
        <p>No bookings found</p>
      ) : (
        bookings.map((b) => (
          <div
            key={b._id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              margin: "10px 0",
              borderRadius: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <p>
              <b>Name:</b> {b.customerName}
            </p>
            <p>
  <b>Vehicle:</b> {b.vehicleId?.name || "Vehicle Deleted"}
</p>
            <p>
  <b>Type:</b> {b.vehicleId?.type || "-"}
</p>

            <button
              onClick={() => deleteBooking(b._id)}
              style={{
                background: "red",
                color: "white",
                padding: "8px 12px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Admin;