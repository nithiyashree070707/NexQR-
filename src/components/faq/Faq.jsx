import { useState } from "react";
import "./Faq.css";

function Faq() {
  const faqs = [
    {
      question: "Is NexQR free to use?",
      answer: "Yes! NexQR is completely free to generate and download QR codes.",
    },
    {
      question: "Can I download my QR code?",
      answer: "Yes, you can download your generated QR code as a PNG image.",
    },
    {
      question: "Is my data stored?",
      answer: "No. NexQR does not store any of your data. Everything stays on your device.",
    },
    {
      question: "Can I generate QR codes for websites and text?",
      answer: "Yes! You can generate QR codes for URLs, text, contact details, Wi-Fi, and more.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <section className="faq">
      <h2>Frequently Asked Questions</h2>

      <p>
        Everything you need to know about generating QR codes with NexQR.
      </p>

      <div className="faq-container">
        {faqs.map((item, index) => (
          <div className="faq-item" key={index}>
            <div
              className="faq-question"
              onClick={() => toggleFaq(index)}
            >
              <h3>{item.question}</h3>

              <span>
                {activeIndex === index ? "−" : "+"}
              </span>
            </div>

            {activeIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Faq;