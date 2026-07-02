import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import BookingPage from "./BookingPage";
import Admin from "./Admin";
import Login from "./Login";

function App() {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      <Routes>
        {/* User Page */}
        <Route path="/" element={<BookingPage />} />

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login onLogin={() => (window.location.href = "/admin")} />}
        />

        {/* Protected Admin */}
        <Route
          path="/admin"
          element={token ? <Admin /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;