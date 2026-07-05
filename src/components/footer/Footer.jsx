import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <h2>NexQR</h2>

          <p>
            Create premium QR codes instantly for websites,
            Wi-Fi, contacts, payments and more.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#">Home</a>
          <a href="#">QR Types</a>
          <a href="#">FAQ</a>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>

          <p>Email</p>
          <p>GitHub</p>
          <p>LinkedIn</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 NexQR. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;