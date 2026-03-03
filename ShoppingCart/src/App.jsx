import Header from "./Header";
import "./App.css";
import Product from "./Product";
import Login from "./Login";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import CartList from "./CartList";
import Signup from "./Signup";
import Profile from "./Profile";

function App() {
  const dispatch = useDispatch();

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<CartList />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;