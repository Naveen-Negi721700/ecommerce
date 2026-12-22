
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import OrderPage from "./pages/OrderPage";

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
