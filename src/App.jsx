import { Routes, Route } from "react-router-dom";
import { HomePage } from "./Pages/HomePage";
import { CheckOut } from "./Pages/CheckOut";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />}></Route>
      <Route path="/checkout" element={<CheckOut />}></Route>
    </Routes>
  );
}

export default App;
