import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("Message sent! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("Could not reach the server. Please email me directly.");
    }
  };

  return (
    <section id="contact">
      <h2 className="section-title">Get in <span>Touch</span></h2>
      <p className="contact-text">
        Have an opportunity or just want to say hi? Send me a message or email me at{" "}
        <a href="mailto:danishwaqargzp@gmail.com">danishwaqargzp@gmail.com</a>
      </p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Your email" value={form.email} onChange={handleChange} required />
        <textarea name="message" rows="5" placeholder="Your message" value={form.message} onChange={handleChange} required />
        <button type="submit" className="btn">Send Message</button>
        {status && <p className="status">{status}</p>}
      </form>
    </section>
  );
}

export default Contact;