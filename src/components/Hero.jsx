import { ArrowRight, Utensils, ShoppingBag, MapPin } from "lucide-react";
import FoodSlider from "./Foodslider";

function Hero() {
  return (
    <section id="home" className="fh-hero">
      <div className="fh-shell fh-hero-grid">
        <div className="fh-hero-copy">
          <p className="fh-eyebrow"><span /> GOOD FOOD. GOOD MOOD.</p>
          <h1>Life tastes<br />better <em>with<br className="hidden sm:block" /> FoodHub.</em></h1>
          <p className="fh-hero-description">
            From sizzling burgers and cheesy pizzas to desi favourites
            and something sweet, find the food that fits your mood.
          </p>
          <div className="fh-hero-actions">
            <a href="#menu" className="fh-btn fh-btn-primary">Explore the menu <ArrowRight size={20} /></a>
            <a href="#about" className="fh-btn fh-btn-outline">Meet FoodHub</a>
          </div>
          <div className="fh-hero-notes">
            <span><Utensils size={18} /> A menu for every craving</span>
            <span><ShoppingBag size={18} /> Easy ordering</span>
          </div>
        </div>
        <div className="fh-hero-visual">
          <div className="fh-orbit fh-orbit-outer" />
          <div className="fh-orbit fh-orbit-inner" />
          <div className="fh-hero-food"><FoodSlider /></div>
          <div className="fh-visual-tag"><MapPin size={18} /> <span>Explore our menu<br /><strong>Your favourites, your way.</strong></span></div>
          <div className="fh-visual-number">01 / THE MENU</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
