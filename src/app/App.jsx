
import React from "react";
import Wishlist from "./pages/Wishlist";
import AdminDashboard from "./pages/admin/AdminDashboard";

// Inside your Routes
<Route
  path="/admin/dashboard"
  element={<AdminDashboard />}
/>

<Route path="/wishlist" element={<Wishlist />} />
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";



const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/checkout" element={<OrderPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
