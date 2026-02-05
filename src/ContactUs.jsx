import "bootstrap/dist/css/bootstrap.min.css";
import "./Style.css";

function ContactUs() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="contact-hero text-center d-flex flex-column justify-content-center align-items-center">
        <h1 className="hero-title">Contact Us</h1>
        <p className="hero-subtitle">
          “We’d love to hear from you! Questions, feedback, or suggestions — we are here to help.”
        </p>
      </section>

      {/* CONTACT INFO */}
      <section className="contact-info container my-5">
        <div className="row g-4">
          <div className="col-md-4">
            <div className="info-card p-4 text-center">
              <i className="bi bi-envelope-fill info-icon"></i>
              <h4>Email</h4>
              <p>support@foodfusion.com</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card p-4 text-center">
              <i className="bi bi-telephone-fill info-icon"></i>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="info-card p-4 text-center">
              <i className="bi bi-geo-alt-fill info-icon"></i>
              <h4>Address</h4>
              <p>123, Gourmet Street, Food City, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="contact-form-section container my-5">
        <h2 className="text-center mb-4 form-title">Send Us a Message</h2>

        <form className="contact-form mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-3">
            <label className="form-label">Your Name</label>
            <input type="text" className="form-control" placeholder="Enter your name" />
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input type="email" className="form-control" placeholder="Enter your email" />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea className="form-control" rows="5" placeholder="Write your message"></textarea>
          </div>

          <div className="text-center">
            <button type="submit" className="btn submit-btn">Send Message</button>
          </div>
        </form>
      </section>

      {/* STYLES */}
      <style>
        {`
          /* HERO SECTION */
          .contact-hero {
            background: linear-gradient(135deg, #ff9966, #ff5e62);
            padding: 90px 20px;
            color: #fff;
            border-radius: 18px;
            margin: 25px 0;
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            animation: fadeIn 1s ease-in-out;
          }
          .hero-title { font-size: 46px; font-weight: 800; letter-spacing: 1px; }
          .hero-subtitle { font-size: 18px; opacity: 0.9; margin-top: 10px; }

          /* INFO CARDS */
          .info-card {
            background: rgba(255,255,255,0.8);
            border-radius: 18px;
            backdrop-filter: blur(12px);
            box-shadow: 0 6px 20px rgba(0,0,0,0.1);
            transition: 0.3s ease;
          }
          .info-card:hover {
            transform: translateY(-7px);
            box-shadow: 0 12px 28px rgba(0,0,0,0.2);
          }
          .info-card h4 { color: #ff5e62; margin-top: 10px; font-weight: 600; }
          .info-icon {
            font-size: 40px;
            color: #ff5e62;
            margin-bottom: 10px;
          }

          /* CONTACT FORM */
          .contact-form {
            background: rgba(255,255,255,0.85);
            padding: 35px;
            border-radius: 18px;
            backdrop-filter: blur(10px);
            box-shadow: 0 8px 30px rgba(0,0,0,0.1);
            transition: 0.3s;
          }
          .contact-form:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 32px rgba(0,0,0,0.15);
          }
          .form-title { color: #ff5e62; font-weight: 700; }

          .submit-btn {
            background: linear-gradient(135deg, #ff7f50, #ff5e62);
            color: #fff;
            padding: 12px 32px;
            border-radius: 50px;
            font-weight: 600;
            border: none;
            transition: 0.3s ease;
          }
          .submit-btn:hover {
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

export default ContactUs;
