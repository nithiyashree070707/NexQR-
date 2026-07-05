import { useState } from "react";
import "./App.css";

import Navbar from "./components/navigation/Navbar";
import Hero from "./components/hero/Hero";
import Output from "./components/output/Output";
import Footer from "./components/footer/Footer";
import QRTypes from "./components/qrtypes/QRType";
import WhyChoose from "./components/whychoose/Whychoose";
import Faq from "./components/faq/Faq";

function App() {
  const [generated, setGenerated] = useState(false);
  const [text, setText] = useState("");

  return (
    <>
      <Navbar />

      {generated ? (
        <Output
          text={text}
          setText={setText}
          setGenerated={setGenerated}
        />
      ) : (
        <>
          <Hero
            text={text}
            setText={setText}
            setGenerated={setGenerated}
          />

          <QRTypes />

          <WhyChoose />

          <Faq />

           <Footer />
        </>
      )}

      
    </>
  );
}

export default App;