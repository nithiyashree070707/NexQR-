function Whychoose() {
  const features = [
    {
      icon: "⚡",
      title: "Fast Generation",
      description: "Generate QR codes instantly with optimized performance."
    },
    {
      icon: "🔒",
      title: "Secure",
      description: "Your data stays private and is never stored."
    },
    {
      icon: "📥",
      title: "High Quality",
      description: "Download crisp PNG QR codes ready for print or digital use."
    },
    {
      icon: "🎨",
      title: "Modern Interface",
      description: "A clean, responsive design that's easy to use on any device."
    }
  ];

  return (
    <section className="why-choose">

      <h2>Why Choose NexQR?</h2>

      <p>
        Everything you need to create beautiful QR codes quickly and securely.
      </p>

      <div className="why-grid">
        {features.map((feature) => (
          <div className="why-item" key={feature.title}>
            <span>{feature.icon}</span>

            <div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Whychoose;