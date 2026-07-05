import { QRCodeCanvas } from "qrcode.react";

function Output({ text, setText, setGenerated }) {

  const newQR = () => {
    setGenerated(false);
    setText("");
  };

  const downloadQR = () => {
    const canvas = document.querySelector("canvas");

    if (!canvas) return;

    const url = canvas.toDataURL("image/png");

    const link = document.createElement("a");
    link.download = "NexQR.png";
    link.href = url;
    link.click();
  };

  return (
    <section className="output">

      <div className="output-container">

        <h1> QR Code Generated Successfully</h1>

        <p>
          Your QR code is ready. Download it or create another one.
        </p>

        <div className="qr-preview">
          <QRCodeCanvas
            value={text}
            size={250}
            includeMargin={true}
          />
        </div>

        <label>Your Input</label>

        <textarea
          value={text}
          readOnly
        />

        <div className="output-buttons">

          <button
            className="download-btn"
            onClick={downloadQR}
          >
            Download QR
          </button>

          <button
            className="new-btn"
            onClick={newQR}
          >
            Generate New
          </button>

        </div>

      </div>

    </section>
  );
}

export default Output;