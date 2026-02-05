import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import "./Style.css";

import { FaHeadset, FaSeedling, FaQuoteLeft } from "react-icons/fa";
import { MdDeliveryDining } from "react-icons/md";

function HomePage() {
  const features = [
    { id: 1, title: "24/7 Support", description: "We are always here for you.", icon: <FaHeadset className="feature-icon" /> },
    { id: 2, title: "Fresh Ingredients", description: "Quality food made daily.", icon: <FaSeedling className="feature-icon" /> },
    { id: 3, title: "Super Fast Delivery", description: "Delivered to you in minutes.", icon: <MdDeliveryDining className="feature-icon" /> },
  ];

  const reviews = [
    { id: 1, text: "Amazing service and delicious food.", name: "Priya" },
    { id: 2, text: "Best quality meals ever. Loved it!", name: "Karan" },
    { id: 3, text: "Very tasty and always on time.", name: "Ayesha" },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero-wrapper">
        <div className="container hero-container">
          <div className="row align-items-center">
            <div className="col-md-6 hero-left">
              <h1 className="hero-title">
                "Savor the Flavor, Delivered to Your Door."
              </h1>
              <p className="hero-subtitle">Fresh • Hot • Delicious | Veg • Non-Veg • Desserts</p>
              <div className="hero-buttons">
                <Link to="/veg" className="btn hero-btn">Explore Menu</Link>
                <Link to="/contactUs" className="btn hero-btn-outline">Contact Us</Link>
              </div>
            </div>

            <div className="col-md-6">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80"
                alt="Food"
                className="img-fluid hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="container my-5">
        <h2 className="section-title text-center mb-4">Why Choose Us?</h2>
        <div className="row g-4">
          {features.map(({ id, title, description, icon }) => (
            <div className="col-md-4" key={id}>
              <div className="feature-card text-center">
                <div className="icon-box">{icon}</div>
                <h4>{title}</h4>
                <p>{description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="reviews-wrapper py-5">
        <div className="container">
          <h2 className="section-title text-center mb-4">What Customers Say</h2>
          <div className="row g-4">
            {reviews.map(({ id, text, name }) => (
              <div className="col-md-4" key={id}>
                <div className="review-card">
                  <FaQuoteLeft className="quote-icon" />
                  <p className="review-text">“{text}”</p>
                  <h6 className="review-name">– {name}</h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer text-center">
        <p>© 2025 • Designed with ❤️ for food lovers</p>
      </footer>

      {/* STYLES */}
      <style>{`
        :root {
          --primary: #ff6a3d;
          --dark: #1b1b1b;
        }

        /* HERO */
        .hero-wrapper {
          padding: 80px 0;
          background: linear-gradient(135deg, #ffb899, #ff6a3d);
          color: #fff;
        }
        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          font-style: italic;
          margin-bottom: 20px;
        }
        .hero-subtitle {
          font-size: 1.3rem;
          margin-bottom: 25px;
        }
        .hero-btn {
          background: #fff;
          color: var(--primary);
          padding: 12px 25px;
          border-radius: 50px;
          font-weight: 600;
          margin-right: 15px;
          transition: 0.3s;
        }
        .hero-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(255, 255, 255, 0.3);
        }
        .hero-btn-outline {
          border: 2px solid #fff;
          color: #fff;
          padding: 12px 25px;
          border-radius: 50px;
          font-weight: 600;
          transition: 0.3s;
        }
        .hero-btn-outline:hover {
          background: #fff;
          color: var(--primary);
        }
        .hero-img {
          border-radius: 25px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.25);
        }

        /* FEATURES */
        .section-title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--primary);
        }
        .feature-card {
          padding: 30px;
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 12px 30px rgba(0,0,0,0.08);
          transition: 0.3s;
          cursor: pointer;
        }
        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 18px 35px rgba(255,106,61,0.2);
        }
        .icon-box {
          font-size: 40px;
          color: var(--primary);
          margin-bottom: 10px;
        }

        /* REVIEWS */
        .reviews-wrapper {
          background: #fff8f5;
        }
        .review-card {
          background: #fff;
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 12px 25px rgba(0,0,0,0.08);
        }
        .quote-icon {
          font-size: 22px;
          color: var(--primary);
          margin-bottom: 10px;
        }
        .review-text {
          font-style: italic;
          color: #333;
          margin-bottom: 10px;
        }
        .review-name {
          color: var(--primary);
          font-weight: 600;
        }

        /* FOOTER */
        .footer {
          padding: 20px 0;
          background: var(--dark);
          color: #fff;
          margin-top: 40px;
        }
      `}</style>
    </>
  );
}

export default HomePage;
