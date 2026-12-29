import { ShoppingBag, Menu, X, User, UtensilsCrossed } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

const navLinks = [
  { name: "Home", id: "home" },
  { name: "Menu", id: "menu" },
  { name: "Services", id: "services" },
  { name: "Our story", id: "about" },
  { name: "Contact", id: "contact" },
];

function Navbar({ onCartClick, onLoginClick, onHomeClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount } = useCart();

  const handleNavigation = (id) => {
    setIsOpen(false);
    onHomeClick();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <header className="fh-header">
      <nav className="fh-shell fh-nav" aria-label="Main navigation">
        <button type="button" onClick={() => handleNavigation("home")} className="fh-brand" aria-label="FoodHub home">
          <span className="fh-brand-mark"><UtensilsCrossed size={22} /></span>
          <span>Food<span>Hub</span><small>THE GOOD FOOD CLUB</small></span>
        </button>
        <div className="fh-nav-links">
          {navLinks.map((link) => <button key={link.id} type="button" onClick={() => handleNavigation(link.id)}>{link.name}</button>)}
        </div>
        <div className="fh-nav-actions">
          <button type="button" onClick={onCartClick} aria-label={`Shopping bag, ${cartCount} items`} className="fh-bag">
            <ShoppingBag size={23} /><span className="fh-cart-count">{cartCount}</span>
          </button>
          <button type="button" onClick={onLoginClick} className="fh-login" aria-label="Sign in"><User size={18} /><span>Sign in</span></button>
          <button type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-label={isOpen ? "Close menu" : "Open menu"} className="fh-mobile-toggle">
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>
      {isOpen && <div className="fh-shell fh-mobile-menu">{navLinks.map((link) => <button key={link.id} type="button" onClick={() => handleNavigation(link.id)}>{link.name}</button>)}</div>}
    </header>
  );
}

export default Navbar;
