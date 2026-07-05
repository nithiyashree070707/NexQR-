function Navbar() {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">
          <h2>
            Nex<span>QR</span>
          </h2>
        </div>

        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Generator</a></li>
          <li><a href="#">Features</a></li>
          <li><a href="#">Pricing</a></li>
        </ul>

        <div className="nav-buttons">
          <a href="#">Sign In</a>
          <button>Get Started</button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;