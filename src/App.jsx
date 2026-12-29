import { useState } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import { CartProvider } from "./context/CartContext";
import OrderSuccess from "./pages/OrderSuccess";
import Register from "./pages/Register";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Services from "./components/Services";

function App() {
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);

  return (
    <CartProvider>
      {!showLogin && !showRegister && (
        <Navbar
          onLoginClick={() => {
            setShowLogin(true);
            setShowCart(false);
            setShowCheckout(false);
            setShowOrderSuccess(false);
          }}
          onCartClick={() => {
            setShowCart(true);
            setShowLogin(false);
            setShowCheckout(false);
            setShowOrderSuccess(false);
          }}
          onHomeClick={() => {
            setShowCart(false);
            setShowLogin(false);
            setShowCheckout(false);
            setShowOrderSuccess(false);
          }}
        />
      )}

      {showOrderSuccess ? (
        <OrderSuccess
          orderTotal={orderTotal}
          onBackHome={() => {
            setShowOrderSuccess(false);
            setShowCart(false);
            setShowLogin(false);
            setShowCheckout(false);
          }}
        />
      ) : showCheckout ? (
        <Checkout
          onOrderPlaced={(orderTotal) => {
            setShowOrderSuccess(true);
            setShowCheckout(false);
            setOrderTotal(orderTotal);
          }}
        />
      ) : showRegister ? (
        <Register
          onBackHome={() => {
            setShowRegister(false);
            setShowLogin(false);
            setShowCart(false);
            setShowCheckout(false);
            setShowOrderSuccess(false);
          }}
          onLoginClick={() => {
            setShowRegister(false);
            setShowLogin(true);
          }}
        />
      ) : showLogin ? (
        <Login
          onBackHome={() => {
            setShowLogin(false);
            setShowRegister(false);
            setShowCart(false);
            setShowCheckout(false);
            setShowOrderSuccess(false);
          }}
          onRegisterClick={() => {
            setShowLogin(false);
            setShowRegister(true);
          }}
        />
      ) : showCart ? (
        <Cart
          onContinueShopping={() => setShowCart(false)}
          onCheckout={() => setShowCheckout(true)}
        />
      ) : (
        <>
          <>
            <Hero />
            <Menu />
            <Services />
            <About />
            <Contact />
            <Footer />
          </>
        </>
      )}
    </CartProvider>
  );
}

export default App;
