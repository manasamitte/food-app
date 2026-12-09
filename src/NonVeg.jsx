import React from "react";
import "./NonVeg.css";

const products = [
  { name: "Chicken Curry Cut", category: "Chicken", image: "currycut.jpeg", price: 189, unit: "500 g" },
  { name: "Chicken Breast Boneless", category: "Chicken", image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=85", price: 249, unit: "500 g" },
  { name: "Chicken Drumsticks", category: "Chicken", image: "cdrumsticks.jpeg", price: 219, unit: "500 g" },
  { name: "Chicken Wings", category: "Chicken", image: "wings.jpeg", price: 199, unit: "500 g" },
  { name: "Chicken Mince", category: "Chicken", image: "mince.jpg", price: 229, unit: "500 g" },
  { name: "Whole Chicken", category: "Chicken", image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=85", price: 349, unit: "1 kg" },
  { name: "Chicken Liver", category: "Chicken", image: "chicken liver.jpeg", price: 99, unit: "250 g" },
  { name: "Chicken Sausages", category: "Cold Cuts", image: "chicken sausages.jpeg", price: 145, unit: "250 g" },
  { name: "Chicken Seekh Kebab", category: "Ready to Cook", image: "cseekh.jpeg", price: 210, unit: "250 g" },
  { name: "Chicken Burger Patty", category: "Ready to Cook", image: "chickenburger.jpeg", price: 180, unit: "2 pcs" },

  { name: "Mutton Curry Cut", category: "Mutton", image: "mutton.jpeg", price: 449, unit: "500 g" },
  { name: "Mutton Boneless", category: "Mutton", image: "muttonboneless.jpg", price: 549, unit: "500 g" },
  { name: "Mutton Keema", category: "Mutton", image: "keema.webp", price: 499, unit: "500 g" },
  { name: "Mutton Chops", category: "Mutton", image: "muttonchops.jpeg", price: 599, unit: "500 g" },
  { name: "Mutton Liver", category: "Mutton", image: "muttonliver.jpeg", price: 189, unit: "250 g" },
  { name: "Mutton Ribs", category: "Mutton", image: "muttonribs.jpeg", price: 529, unit: "500 g" },
  { name: "Goat Leg Pieces", category: "Mutton", image: "goat.jpg", price: 479, unit: "500 g" },
  { name: "Mutton Shami Kebab", category: "Ready to Cook", image: "muttonshami.jpeg", price: 260, unit: "250 g" },

  { name: "Pork Curry Cut", category: "Pork", image: "porkcurrycut.webp", price: 329, unit: "500 g" },
  { name: "Pork Boneless", category: "Pork", image: "porkboneless.jpeg", price: 369, unit: "500 g" },
  { name: "Pork Chops", category: "Pork", image: "porkchops.jpg", price: 399, unit: "500 g" },
  { name: "Pork Sausages", category: "Cold Cuts", image: "porksausages.webp", price: 220, unit: "250 g" },
  { name: "Pork Mince", category: "Pork", image: "porkmince.avif", price: 349, unit: "500 g" },
  { name: "Pork Ribs", category: "Pork", image: "porkribs.webp", price: 429, unit: "500 g" },

  { name: "Rohu Fish Curry Cut", category: "Freshwater Fish", image: "rohufishcurrycut.webp", price: 179, unit: "500 g" },
  { name: "Rawas Fillet", category: "Sea Fish", image: "rawasfillet.png", price: 399, unit: "250 g" },
  { name: "Pomfret Whole", category: "Sea Fish", image: "pomfret.webp", price: 549, unit: "2 pcs" },
  { name: "Basa Fillet", category: "Sea Fish", image: "basa.webp", price: 229, unit: "250 g" },
  { name: "Salmon Fillet", category: "Sea Fish", image: "salmonraw.webp", price: 699, unit: "250 g" },
  { name: "Seer Fish Steaks", category: "Sea Fish", image: "SeerFishSteaks.jpeg", price: 449, unit: "500 g" },
  { name: "Tilapia Whole", category: "Freshwater Fish", image: "tilapia.jpeg", price: 199, unit: "500 g" },
  { name: "Catla Fish Curry Cut", category: "Freshwater Fish", image: "catla.webp", price: 169, unit: "500 g" },
  { name: "Tuna Steaks", category: "Sea Fish", image: "tunasteaks.webp", price: 499, unit: "250 g" },
  { name: "Prawns Medium", category: "Seafood", image: "prawnsm.webp", price: 299, unit: "250 g" },
  { name: "Prawns Large", category: "Seafood", image: "prawnsl.webp", price: 449, unit: "250 g" },
  { name: "Squid Rings", category: "Seafood", image: "squidrings.jpeg", price: 269, unit: "250 g" },
  { name: "Crab", category: "Seafood", image: "crabraw.webp", price: 399, unit: "500 g" },
  { name: "Mussels", category: "Seafood", image: "mussels.jpeg", price: 299, unit: "250 g" },

  { name: "Farm Fresh Eggs", category: "Eggs", image: "farmfresh.jpeg", price: 89, unit: "6 pcs" },
  { name: "Country Eggs", category: "Eggs", image: "country.webp", price: 115, unit: "6 pcs" },
  { name: "Free Range Eggs", category: "Eggs", image: "freerange.avif", price: 145, unit: "6 pcs" },
  { name: "Chicken Salami", category: "Cold Cuts", image: "chickensalami.jpeg", price: 175, unit: " slice pack" },
  { name: "Smoked Chicken", category: "Cold Cuts", image: "smokedchicken.jpeg", price: 240, unit: "200 g" },
  { name: "Fish Fingers", category: "Ready to Cook", image: "fishfingers.jpeg", price: 220, unit: "250 g" },
  { name: "Breaded Prawns", category: "Ready to Cook", image: "breadedp.webp", price: 280, unit: "250 g" },
  { name: "Chicken Nuggets", category: "Ready to Cook", image: "nuggets.jpeg", price: 190, unit: "250 g" },
];

function NonVeg() {
  return (
    <main className="nonveg-page">
      
      <header className="nonveg-header">
        <div>
          <p className="nonveg-kicker">FRESH PICKS, DELIVERED</p>
          <h1>Meat, Fish & Eggs</h1>
          <br/ >
          <p className="nonveg-subtitle">
            Quality cuts and seafood for your next meal
          </p>
        </div>
        <span className="nonveg-count">{products.length} products</span>
      </header>

      <section className="nonveg-grid" aria-label="Meat, fish and eggs">
        {products.map((product) => (
          <article className="nonveg-card" key={product.name}>
            <div className="nonveg-image-wrap">
              <span className="nonveg-badge"><i aria-hidden="true">✦</i> FRESH</span>
              <img
                className="nonveg-image"
                src={product.image}
                alt={product.name}
                loading="lazy"
              />
            </div>

            <div className="nonveg-details">
              <p className="nonveg-category">{product.category}</p>
              <h2>{product.name}</h2>
              <p className="nonveg-unit">{product.unit}</p>

              <div className="nonveg-buy-row">
                <p className="nonveg-price">
                  <span>₹</span>
                  {product.price}
                </p>
                <button
                  className="nonveg-add-button"
                  type="button"
                  aria-label={`Add ${product.name} to cart`}
                >
                  ADD
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}

export default NonVeg;
