import { Utensils, ShoppingBag, Heart, ArrowRight } from "lucide-react";
import pizza from "../assets/pizza.png";

function About() {
  const features = [
    { icon: <Utensils size={25} />, title: "Find your flavour", description: "Explore familiar favourites and discover something new, from burgers to biryani." },
    { icon: <ShoppingBag size={25} />, title: "Make it your meal", description: "Choose your dishes, adjust your quantities and review everything in your bag." },
    { icon: <Heart size={25} />, title: "Food for every mood", description: "A quick bite, a comforting dinner or a sweet treat. There is plenty to explore." },
  ];
  return (
    <section id="about" className="fh-about fh-section">
      <div className="fh-shell">
        <div className="fh-about-grid">
          <div className="fh-about-art"><span>MADE FOR<br />YOUR MOOD</span><img src={pizza} alt="Pizza with a crisp golden crust" /></div>
          <div>
            <p className="fh-eyebrow"><span /> OUR STORY</p>
            <h2>Good food.<br /><em>Better moments.</em></h2>
            <p className="fh-about-copy">FoodHub is designed around a simple idea: choosing what to eat should be as enjoyable as the meal itself. We bring favourite dishes into one easy-to-explore menu.</p>
            <p className="fh-about-copy">Whether it's a solo lunch, a family dinner or something to share with friends, make your next food moment a little more delicious.</p>
            <a href="#menu" className="fh-btn fh-btn-primary">Find your next meal <ArrowRight size={18} /></a>
          </div>
        </div>
        <div className="fh-feature-grid">{features.map((feature) => (
          <article key={feature.title} className="fh-feature"><span>{feature.icon}</span><h3>{feature.title}</h3><p>{feature.description}</p></article>
        ))}</div>
      </div>
    </section>
  );
}
export default About;
