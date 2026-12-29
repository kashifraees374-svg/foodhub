import { Utensils, ShoppingBag, Bike, ArrowRight } from "lucide-react";

const services = [
  { icon: <Utensils size={24} />, title: "Explore the full menu", description: "Browse burgers, pizzas, desi meals, pasta, desserts and drinks in one place.", link: "Browse dishes" },
  { icon: <ShoppingBag size={24} />, title: "Build your order", description: "Add the dishes you love, adjust portions in your shopping bag and see your total before checkout.", link: "Start choosing" },
  { icon: <Bike size={24} />, title: "Delivery checkout", description: "Enter delivery details, review the delivery fee and see your cash-on-delivery order summary.", link: "Explore the menu" },
];

export default function Services() {
  return (
    <section id="services" className="fh-services fh-section">
      <div className="fh-shell">
        <p className="fh-eyebrow"><span /> HOW IT WORKS</p>
        <h2>Made for <em>your appetite.</em></h2>
        <div className="fh-feature-grid">
          {services.map((service) => (
            <article className="fh-feature" key={service.title}>
              <span>{service.icon}</span><h3>{service.title}</h3><p>{service.description}</p>
              <a href="#menu">{service.link} <ArrowRight size={15} className="inline" /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
