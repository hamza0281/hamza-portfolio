import { useState } from "react";
import "./index.css";
import photo from "./assets/photo.jpg";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const LINKS = {
  github: "https://github.com/hamza0281",
  linkedin: "https://www.linkedin.com/in/ameer-hamza-9b110b344",
  email: "danishwaqargzp@gmail.com",
};

const PROJECTS = [
  {
    title: "TaskFlow",
    text: "A task manager where you add, edit, complete and delete tasks. Everything is saved in a database, so your list is still there when you come back.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/hamza0281/taskflow",
    live: "https://taskflow-x5fk.onrender.com/",
  },
  {
    title: "This Portfolio",
    text: "The site you are on. The contact form below sends your message to my own Express API, which stores it in MongoDB Atlas.",
    stack: ["React", "Vite", "Express", "MongoDB Atlas", "Vercel", "Render"],
    github: "https://github.com/hamza0281/hamza-portfolio",
    live: "https://hamza-portfolio-beryl.vercel.app/",
  },
  {
    title: "HEV Energy Simulation",
    text: "A simulation of how a hybrid car splits work between engine and battery to save fuel. I compared several control strategies on the standard UDDS drive cycle.",
    stack: ["MATLAB", "Simulink", "Stateflow"],
    github: "https://github.com/hamza0281/hev-energy-management",
    live: "",
  },
  {
    title: "Spotify Web Player Clone",
    text: "A music player screen with Home, Search and Library pages. Play, pause, skip, shuffle, repeat and a seekable progress bar all work.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: "",
    live: "",
  },
];

const SKILLS = [
  ["Frontend", "React, JavaScript, HTML, CSS, Responsive design"],
  ["Backend", "Node.js, Express, Python, REST APIs"],
  ["Databases", "MongoDB, SQL"],
  ["Tools", "Git, GitHub, Render, Vercel"],
  ["Core CS", "Data Structures and Algorithms (Java), OOP"],
  ["Engineering", "MATLAB, Simulink, AutoCAD, SolidWorks, ANSYS"],
];

const FLOW = [
  { name: "React", note: "Vercel" },
  { name: "Express API", note: "Render" },
  { name: "MongoDB", note: "Atlas" },
];

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "idle", text: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "sending", text: "Sending. The server may take up to a minute to wake up." });
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("bad response");
      setForm({ name: "", email: "", message: "" });
      setStatus({ type: "ok", text: "Message sent. I will get back to you soon." });
    } catch {
      setStatus({ type: "error", text: "Could not reach the server. Try again in a minute, or email me directly." });
    }
  };

  return (
    <form className="form" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={onChange} required />
      </label>
      <label>
        Email
        <input name="email" type="email" value={form.email} onChange={onChange} required />
      </label>
      <label>
        Message
        <textarea name="message" rows="5" value={form.message} onChange={onChange} required />
      </label>
      <button className="btn primary" disabled={status.type === "sending"}>
        {status.type === "sending" ? "Sending..." : "Send message"}
      </button>
      {status.text && <p className={`status ${status.type}`} role="status">{status.text}</p>}
    </form>
  );
}

export default function App() {
  const [hasPhoto, setHasPhoto] = useState(true);
  return (
    <>
      <div className="bg" aria-hidden="true">
        <span className="blob b1" />
        <span className="blob b2" />
        <span className="blob b3" />
      </div>

      <header className="nav">
        <a className="brand" href="#top">Ameer Hamza</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
                <section className="hero wrap">
          <div className="hero-text">
            <p className="hello">Hi, I am</p>
            <h1>Ameer Hamza</h1>
            <p className="role">Full stack developer. I build web apps from the screen you click to the database behind it.</p>
            <div className="cta">
              <a className="btn primary" href="#projects">See my projects</a>
              <a className="btn" href="#contact">Contact me</a>
            </div>
          </div>

          <div className="portrait">
            {hasPhoto ? (
              <img
                className="portrait-img"
                src={photo}
                alt="Ameer Hamza"
                onError={() => setHasPhoto(false)}
              />
            ) : (
              <div className="portrait-fallback">AH</div>
            )}
          </div>
        </section>

        <section id="projects" className="wrap section">
          <h2>Projects</h2>
          <div className="grid">
            {PROJECTS.map((p) => (
              <article className="card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <ul className="tags">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap section">
          <h2>Skills</h2>
          <dl className="skills">
            {SKILLS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

                <section id="about" className="wrap section">
          <h2>About</h2>
          <div className="about-grid">
            <div className="about">
              <p>
                I am a third-year B.Tech student at Aligarh Muslim University. I like building things that
                people can actually open and use, so I deploy every project I finish. At DX Ray Hackathon 2026
                I won Community Choice and Best X-Ray Effect among 38 teams in 72 hours.
              </p>
              <p>I am looking for an internship where I can work on React and Python backends and learn from code reviews.</p>
            </div>

            <div className="flow" aria-label="How my portfolio works">
              <p className="flow-title">How this site works</p>
              {FLOW.map((f, i) => (
                <div className="flow-row" key={f.name}>
                  <div className="flow-box">
                    <strong>{f.name}</strong>
                    <span>{f.note}</span>
                  </div>
                  {i < FLOW.length - 1 && <div className="flow-line" />}
                </div>
              ))}
              <p className="flow-note">You send a message, the API checks it, the database keeps it.</p>
            </div>
          </div>
        </section>

        <section id="contact" className="wrap section contact">
          <h2>Contact</h2>
          <p className="lead">
            Write to me here or at <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>.
          </p>
          <Contact />
        </section>
      </main>

      <footer className="footer wrap">
        <span>Ameer Hamza, Aligarh, India</span>
        <span className="flinks">
          <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          {LINKS.linkedin && <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </span>
      </footer>
    </>
  );
}