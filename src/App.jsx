import { Routes, Route } from "react-router-dom";
import { HomePage } from "./Pages/HomePage";
import { CheckOut } from "./Pages/CheckOut";
import Order from "./Pages/OrderPage";
import Tracking from "./Pages/TrackingPage";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route index element={<HomePage />}></Route>
      <Route path="/checkout" element={<CheckOut />}></Route>
      <Route path="/orders" element={<Order />}></Route>
      <Route path="/tracking" element={<Tracking />}></Route>
    </Routes>
  );
}

export default App;
