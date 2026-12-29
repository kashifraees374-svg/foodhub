import { useState } from "react";

const localImages = import.meta.glob("../assets/food-images/*.png", {
  eager: true,
  query: "?url",
  import: "default",
});

export default function FoodImage({ food, className = "" }) {
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const key = food.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const fallback = localImages[`../assets/food-images/${key}.png`];

  return (
    <div className={`fh-dish-image ${className}`}>
      {fallback && <img src={fallback} alt={photoLoaded ? "" : food.name} className="fh-dish-art" loading="lazy" />}
      <img src={food.image} alt={photoLoaded || !fallback ? food.name : ""} loading="lazy"
        className={`fh-dish-photo ${photoLoaded || !fallback ? "is-loaded" : ""}`}
        onLoad={() => setPhotoLoaded(true)} onError={() => setPhotoLoaded(false)} />
    </div>
  );
}
