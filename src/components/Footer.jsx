import { ArrowUp, UtensilsCrossed } from "lucide-react";

function Footer() {
  const quickLinks = [{ name: "Home", id: "home" }, { name: "Menu", id: "menu" }, { name: "Services", id: "services" }, { name: "Our story", id: "about" }, { name: "Contact", id: "contact" }];
  return (
    <footer className="fh-footer">
      <div className="fh-shell">
        <div className="fh-footer-grid">
          <div>
            <a href="#home" className="fh-brand"><span className="fh-brand-mark"><UtensilsCrossed size={22} /></span><span>Food<span>Hub</span><small>THE GOOD FOOD CLUB</small></span></a>
            <p>From quick bites to comforting meals, explore flavours for every mood.</p>
          </div>
          <div><h3>Explore FoodHub</h3><ul>{quickLinks.map((link) => <li key={link.id}><a href={`#${link.id}`}>{link.name}</a></li>)}</ul></div>
          <div><h3>Hungry for something good?</h3><p>Browse the menu and build a meal that's just right for you.</p><a className="fh-footer-link" href="#menu">View the menu →</a></div>
        </div>
        <div className="fh-footer-bottom"><span>© {new Date().getFullYear()} FoodHub. All rights reserved.</span><button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <ArrowUp size={18} /></button></div>
      </div>
    </footer>
  );
}
export default Footer;
