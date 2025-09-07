import React from "react";

const products = [
  {
    name: "Theta Buds",
    desc: "Premium TWS earbuds with bespoke design and superior audio quality.",
    img: "/images/theta-buds.png"
  },
  {
    name: "Orbital Dock",
    desc: "A travel-ready charging dock that doubles as a stylish desk accessory.",
    img: "/images/orbital-dock.png"
  },
  {
    name: "Phanes Case",
    desc: "Engine-inspired design for true enthusiasts, combining art and audio.",
    img: "/images/phanes-case.png"
  }
];

const ProductCards = () => {
  return (
    <section id="products" className="product-section">
      <h2>Our Products</h2>
      <div className="product-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductCards;
