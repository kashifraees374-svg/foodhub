import { useEffect, useState } from "react";
import burger from "../assets/burger.png";
import pizza from "../assets/pizza.png";
import drink from "../assets/drink.png";

const TIME = 3000; 

const slides = [
  { id: 1, name: "Burger", image: burger },
  { id: 2, name: "Pizza", image: pizza },
  { id: 3, name: "Drink", image: drink },
];

export default function FoodSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % slides.length),
      TIME,
    );
    return () => clearInterval(id);
  }, []);

  const prev = (active - 1 + slides.length) % slides.length;

  return (
    <div className="food-slider">
      <style>{`
        .food-slider {
          position: relative;
          width: min(500px, 90vw);
          aspect-ratio: 1;
          animation: food-float 3s ease-in-out infinite;
        }
        .food-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          opacity: 0;
          transform: translateX(80px) scale(.6) rotate(25deg);
          transition: opacity .3s;
          pointer-events: none;
        }
        .food-slide.active {
          opacity: 1;
          transform: none;
          transition: opacity .6s, transform .8s cubic-bezier(.34,1.4,.64,1);
        }
        .food-slide.prev {
          transform: translateX(-80px) scale(.6) rotate(-25deg);
          transition: opacity .5s, transform .6s ease-in;
        }
        @keyframes food-float {
          50% { translate: 0 -15px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .food-slider { animation: none; }
          .food-slide, .food-slide.prev { transform: none; }
        }
      `}</style>

      {slides.map((food, i) => (
        <img
          key={food.id}
          src={food.image}
          alt={food.name}
          aria-hidden={i !== active}
          className={
            "food-slide" +
            (i === active ? " active" : i === prev ? " prev" : "")
          }
        />
      ))}
    </div>
  );
}
