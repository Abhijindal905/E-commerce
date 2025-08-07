import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Details from './pages/Details';
import Cart from './pages/Cart';
import Register from './UserHelper/Register';
import Login from './UserHelper/Login';
import Checkout from './pages/CheckOut';
import Billing from './pages/Billing';
import Footer from './components/Footer';

function App() {
  const [cart, setCart] = useState([]);

  return (
    <Router>
      <Header cart={cart} />
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Home cart={cart} setCart={setCart} />} />
          <Route path="/details" element={<Details />} />
          <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/billing" element={<Billing />} />
        </Routes>
    <Footer />
    </Router>
  );
}

export default App;
