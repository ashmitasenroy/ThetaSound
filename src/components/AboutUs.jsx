import React from "react";

const AboutUs = () => {
  return (
    <section id="about-us" className="about-us-section">
      <h2>About Us</h2>
      <p>
        Theta Sound is an innovative audio technology company dedicated to
        redefining the listening experience. Our flagship product, Theta Buds,
        epitomizes our commitment to exclusivity, cutting-edge design, and
        advanced connectivity.
      </p>

      <div className="cards-container">
        <div className="about-card">
          <h3>Our Vision</h3>
          <p>
            A future where sound devices seamlessly integrate into every facet
            of life, embodying sophistication and innovation.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Mission</h3>
          <p>
            To establish ourselves as a premier DesignTech lifestyle brand by
            creating valuable, niche audio devices that blend technology with
            bespoke design.
          </p>
        </div>

        <div className="about-card">
          <h3>Our Values</h3>
          <p>
            Presence · Craft · Integrity · Ambition · Care (privacy + health) ·
            Resourcefulness · Discipline
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
