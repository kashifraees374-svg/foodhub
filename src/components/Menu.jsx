import { useState } from "react";
import { Search, X } from "lucide-react";
import { foods, categories } from "../data/food";
import FoodCard from "./FoodCard";

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filteredFoods = foods.filter((food) => {
    const matchesCategory = activeCategory === "All" || food.category === activeCategory;
    const text = query.trim().toLowerCase();
    return matchesCategory && [food.name, food.category, food.description].some((value) => value.toLowerCase().includes(text));
  });

  return (
    <section id="menu" className="fh-menu fh-section">
      <div className="fh-shell">
        <div className="fh-section-heading">
          <div>
            <p className="fh-eyebrow"><span /> THE MENU</p>
            <h2>Find your <em>favourite.</em></h2>
          </div>
          <p>Big flavours, familiar comforts and everything in between. Pick a category or explore the entire menu.</p>
        </div>
        <div className="fh-menu-toolbar">
          <div className="fh-menu-filter" aria-label="Food categories">
            {categories.map((category) => (
              <button key={category} type="button" aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`fh-filter ${activeCategory === category ? "is-active" : ""}`}>
                {category === "All" ? "All dishes" : category}
              </button>
            ))}
          </div>
          <div className="fh-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" aria-label="Search the menu" placeholder="Search dishes..." value={query} onChange={(event) => setQuery(event.target.value)} />
            {query && <button type="button" aria-label="Clear menu search" onClick={() => setQuery("")}><X size={17} /></button>}
          </div>
        </div>
        <div className="fh-menu-meta"><span>{activeCategory === "All" ? "Explore all dishes" : activeCategory}</span><span aria-live="polite">{filteredFoods.length} items</span></div>
        {filteredFoods.length ? <div className="fh-food-grid">
          {filteredFoods.map((food) => <FoodCard key={food.id} food={food} />)}
        </div> : <div className="fh-empty"><h3>No dishes found</h3><p>Try a different search or explore the whole menu.</p><button type="button" onClick={() => { setQuery(""); setActiveCategory("All"); }}>Show all dishes</button></div>}
      </div>
    </section>
  );
}

export default Menu;
