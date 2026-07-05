function Generator({ text, setText, setGenerated }) {

  const generateQR = () => {
    if (text.trim() === "") {
      alert("Please enter text or a URL");
      return;
    }

    setGenerated(true);
  };

  return (
    <div className="generator-card">

      <h2>Generation Console</h2>

      <p>Enter your URL or text</p>

      <textarea
        placeholder="Enter URL or Text..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={generateQR}>
        Generate QR
      </button>

    </div>
  );
}

export default Generator;