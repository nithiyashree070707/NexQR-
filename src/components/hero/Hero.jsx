import Generator from "../generator/Generator";

function Hero({ text, setText, setGenerated }) {
  return (
    <section className="hero">

      <div className="hero-image">
        <img
          src="https://www.how2shout.com/wp-content/uploads/2023/08/QRky-QR-Code-Generator-more.png"
          alt="QR Code Generator"
        />
      </div>

      <div className="hero-content">
        <h1>
          Create QR Codes
          <span> Effortlessly.</span>
        </h1>

        <p>
          Generate secure QR codes for websites, text,
          Wi-Fi, contacts, payments, and more in just a few seconds.
        </p>

        <Generator
          text={text}
          setText={setText}
          setGenerated={setGenerated}
        />
      </div>

    </section>
  );
}

export default Hero;