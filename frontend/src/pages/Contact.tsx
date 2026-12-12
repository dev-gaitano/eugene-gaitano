import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import "./Contact.css";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      form.subject || `Portfolio Inquiry from ${form.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:eugenecampbellgaitano@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <>
      <Navbar />

      <main className="contact-page">
        <div className="contact-container">
          <header className="contact-header">
            <h1>GET IN TOUCH</h1>
          </header>

          <div className="contact-grid">
            <section className="contact-form-card" aria-label="Contact Form">
              <h2 className="contact-card-title">SEND A MESSAGE</h2>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name">Name</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email">Email</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project idea, role, or hello"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me a bit about what you're building..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-actions">
                  <button type="submit" className="btn-submit">
                    Send Message
                  </button>
                  {submitted && (
                    <span className="form-status" role="status">
                      Opening your mail client...
                    </span>
                  )}
                </div>
              </form>
            </section>

            <aside className="contact-info-col" aria-label="Direct Contact">
              <section className="contact-info-card">
                <ul className="contact-details-list">
                  <li className="contact-detail-item">
                    <span className="detail-label">Email</span>
                    <a
                      href="mailto:eugenecampbellgaitano@gmail.com"
                      className="detail-value"
                    >
                      eugenecampbellgaitano@gmail.com
                    </a>
                  </li>

                  <li className="contact-detail-item">
                    <span className="detail-label">Phone</span>
                    <a href="tel:+254712743234" className="detail-value">
                      +254 712 743 234
                    </a>
                  </li>

                  <li className="contact-detail-item">
                    <span className="detail-label">Location</span>
                    <span className="detail-value"> Nairobi, Kenya </span>
                  </li>
                </ul>
              </section>

              <section className="contact-info-card">
                <h2 className="contact-card-title">Elsewhere</h2>
                <ul className="contact-socials-list">
                  <li>
                    <a
                      href="https://github.com/dev-gaitano"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-row"
                    >
                      <span className="social-name">GitHub</span>
                      <span className="social-handle">
                        github.com/dev-gaitano
                      </span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://linkedin.com/in/eugene-gaitano"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-row"
                    >
                      <span className="social-name">LinkedIn</span>
                      <span className="social-handle">in/eugene-gaitano</span>
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://linktr.ee/eugenegaitano"
                      target="_blank"
                      rel="noreferrer"
                      className="social-link-row"
                    >
                      <span className="social-name">Linktree</span>
                      <span className="social-handle">
                        linktr.ee/eugenegaitano
                      </span>
                    </a>
                  </li>
                </ul>
              </section>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}

export default Contact;
