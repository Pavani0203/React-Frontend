import "bootstrap/dist/css/bootstrap.min.css";
import "./Style.css";

function AboutUs() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="about-hero text-center d-flex flex-column justify-content-center align-items-center">
        <h1 className="hero-title">About Us</h1>
        <p className="hero-subtitle">
          “Cooking is not just a craft; it’s the art of serving love on a plate.”
        </p>
      </section>

      {/* OUR MISSION & VISION */}
      <section className="info-section container my-5">
        <div className="row g-4">
          <div className="col-md-6">
            <div className="info-card p-4 glass-card">
              <i className="bi bi-bullseye info-icon"></i>
              <h2 className="info-title">Our Mission</h2>
              <p>
                To deliver fresh, high-quality, and delicious meals that bring joy to every table.
                Our focus is on taste, health, and sustainability — giving every customer a delightful food experience.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="info-card p-4 glass-card">
              <i className="bi bi-eye-fill info-icon"></i>
              <h2 className="info-title">Our Vision</h2>
              <p>
                To become the most loved and trusted food brand, spreading happiness through every dish.
                We believe every meal should be an experience to cherish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NICE QUOTE */}
      <section className="quote-section text-center my-5">
        <blockquote className="quote">
          “Good food is the foundation of genuine happiness.”
        </blockquote>
        <p className="quote-author">— Chef & Founder</p>
      </section>

      {/* CORE VALUES */}
      <section className="values-section container my-5">
        <h2 className="section-title text-center mb-4">Our Core Values</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="value-card p-4 text-center">
              <i className="bi bi-award-fill value-icon"></i>
              <h4>Quality</h4>
              <p>We use the freshest ingredients and maintain high standards.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-card p-4 text-center">
              <i className="bi bi-heart-fill value-icon"></i>
              <h4>Passion</h4>
              <p>Every dish is crafted with love, creativity, and dedication.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="value-card p-4 text-center">
              <i className="bi bi-people-fill value-icon"></i>
              <h4>Customer First</h4>
              <p>We prioritize customer satisfaction above everything else.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-section text-center my-5">
        <h2 className="section-title">Stay Connected</h2>
        <p>Have questions or suggestions? Feel free to reach out anytime!</p>
        <a href="/contact" className="btn contact-btn">Contact Us</a>
      </section>

      {/* STYLES */}
      <style>
        {`
          /* HERO SECTION */
          .about-hero {
            background: linear-gradient(135deg, #ff9966, #ff5e62);
            padding: 90px 20px;
            color: #fff;
            border-radius: 18px;
            margin: 25px 0;
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            animation: fadeIn 1s ease-in-out;
          }
          .hero-title { font-size: 46px; font-weight: 800; }
          .hero-subtitle { font-size: 18px; opacity: 0.9; }

          /* GLASS CARD COMMON */
          .glass-card {
            background: rgba(255,255,255,0.8);
            backdrop-filter: blur(10px);
            border-radius: 18px;
            box-shadow: 0 6px 18px rgba(0,0,0,0.1);
            transition: 0.3s;
          }
          .glass-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 28px rgba(0,0,0,0.2);
          }

          .info-title {
            color: #ff5e62;
            font-size: 26px;
            font-weight: 700;
            margin-bottom: 12px;
          }
          .info-icon {
            font-size: 40px;
            color: #ff5e62;
            margin-bottom: 10px;
          }

          /* QUOTE */
          .quote-section {
            background: #fff3e0;
            padding: 60px 20px;
            border-radius: 18px;
            box-shadow: 0 8px 20px rgba(0,0,0,0.07);
          }
          .quote {
            font-size: 30px;
            font-style: italic;
            color: #ff5e62;
          }
          .quote-author {
            margin-top: 12px;
            font-weight: 600;
            color: #333;
          }

          /* VALUES */
          .value-card {
            background: linear-gradient(135deg, #ff7f50, #ff5e62);
            color: #fff;
            border-radius: 18px;
            transition: 0.3s;
          }
          .value-card:hover {
            transform: scale(1.06);
          }
          .value-icon {
            font-size: 38px;
            margin-bottom: 12px;
          }

          /* CONTACT CTA */
          .contact-btn {
            background: linear-gradient(135deg, #ff7f50, #ff5e62);
            color: #fff;
            padding: 12px 32px;
            border-radius: 50px;
            font-weight: 600;
            text-decoration: none;
            transition: 0.3s;
          }
          .contact-btn:hover {
            transform: scale(1.07);
            box-shadow: 0 8px 18px rgba(0,0,0,0.2);
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-25px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </>
  );
}

export default AboutUs;
