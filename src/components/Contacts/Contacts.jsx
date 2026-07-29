import { useState } from "react";
import "./Contacts.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email";
    }

    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateForm();

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setSending(true);

    // Simulating sending the message
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setSending(false);
    setSent(true);

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    setTimeout(() => {
      setSent(false);
    }, 3000);
  }

  return (
    <section id="contact" className="contact-section">

      <h2>Get In Touch</h2>

      <form className="contact-form" onSubmit={handleSubmit}>

        <div className="form-group">

          <label htmlFor="name">Name:</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? "error" : ""}
          />

          {errors.name && (
            <span className="error-msg">
              {errors.name}
            </span>
          )}

        </div>


        <div className="form-group">

          <label htmlFor="email">Email:</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? "error" : ""}
          />

          {errors.email && (
            <span className="error-msg">
              {errors.email}
            </span>
          )}

        </div>


        <div className="form-group">

          <label htmlFor="message">Message:</label>

          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Enter Your Message"
            value={formData.message}
            onChange={handleChange}
            className={errors.message ? "error" : ""}
          />

          {errors.message && (
            <span className="error-msg">
              {errors.message}
            </span>
          )}

        </div>


        <button
          type="submit"
          className="contact-btn"
          disabled={sending}
        >
          {sending
            ? "Sending..."
            : sent
            ? "✅ Message Sent"
            : "Send Your Response 🚀"}
        </button>

      </form>

    </section>
  );
}

export default Contact;