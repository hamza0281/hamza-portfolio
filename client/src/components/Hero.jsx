function Hero() {
  return (
    <section className="hero">
      <p className="greeting">Hi, I'm</p>
      <h1>Ameer Hamza</h1>
      <h2>Full Stack Developer</h2>
      <p className="tagline">
        I build web applications with React, Node.js and Python.
      </p>
      <div className="buttons">
        <a href="#projects" className="btn">See my projects</a>
        <a href="https://github.com/hamza0281" target="_blank" className="btn btn-outline">
          GitHub
        </a>
      </div>
    </section>
  );
}

export default Hero;