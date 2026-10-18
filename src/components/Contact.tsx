import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { portfolioData } from "../data/portfolioData";

export const Contact: React.FC = () => {
  const { contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    type: "success" | "error" | "info" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setFormStatus({
        type: "error",
        message: "Please enter your valid name (at least 2 characters)."
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setFormStatus({
        type: "error",
        message: "Please enter a valid email address."
      });
      return;
    }

    if (!trimmedMessage || trimmedMessage.length < 5) {
      setFormStatus({
        type: "error",
        message: "Please write a message with at least 5 characters."
      });
      return;
    }

    setIsSubmitting(true);
    setFormStatus({ type: null, message: "" });

    let sentSuccessfully = false;

    // 1. Try Formspree if endpoint configured
    if (contact.formspreeEndpoint && contact.formspreeEndpoint.trim().length > 0) {
      try {
        const response = await fetch(contact.formspreeEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _replyto: trimmedEmail
          })
        });
        if (response.ok) {
          sentSuccessfully = true;
        }
      } catch (err) {
        console.warn("Formspree attempt:", err);
      }
    }

    // 2. Try EmailJS if configured
    if (!sentSuccessfully && contact.emailjsServiceId && contact.emailjsTemplateId && contact.emailjsPublicKey) {
      try {
        await emailjs.send(
          contact.emailjsServiceId,
          contact.emailjsTemplateId,
          {
            from_name: trimmedName,
            from_email: trimmedEmail,
            message: trimmedMessage,
            to_name: "Hari Charan",
            reply_to: trimmedEmail
          },
          contact.emailjsPublicKey
        );
        sentSuccessfully = true;
      } catch (err) {
        console.warn("EmailJS attempt:", err);
      }
    }

    setIsSubmitting(false);

    if (sentSuccessfully) {
      setFormStatus({
        type: "success",
        message: "Your message has been sent directly to Hari Charan! Thank you for reaching out."
      });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setFormStatus({ type: null, message: "" });
      }, 6000);
    } else {
      // If neither cloud email service is linked yet, open direct mail client to guarantee delivery
      const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
        `Portfolio Inquiry from ${trimmedName}`
      )}&body=${encodeURIComponent(
        `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
      )}`;

      window.location.href = mailtoUrl;

      setFormStatus({
        type: "success",
        message: `Opening your email client to send directly to ${contact.email}. Your message is ready!`
      });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setFormStatus({ type: null, message: "" });
      }, 7000);
    }
  };

  return (
    <section className="contact" id="contact">
      <h2 className="heading">
        <i className="fas fa-headset" aria-hidden="true"></i> Get in <span>Touch</span>
      </h2>

      <div className="container">
        <div className="content">
          <div className="image-box">
            <img
              draggable="false"
              src="/assets/images/contact.avif"
              alt="Get in Touch"
            />

            <div className="contact-badges">
              <a
                href={`mailto:${contact.email}`}
                className="contact-badge-item"
                title="Send Email"
              >
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <span>{contact.email}</span>
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-badge-item"
                title="LinkedIn"
              >
                <i className="fab fa-linkedin" aria-hidden="true"></i>
                <span>LinkedIn</span>
              </a>

              <a
                href={contact.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-badge-item"
                title="Telegram"
              >
                <i className="fab fa-telegram-plane" aria-hidden="true"></i>
                <span>Telegram</span>
              </a>
            </div>
          </div>

          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <div className="field">
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  aria-label="Name"
                  disabled={isSubmitting}
                />
                <i className="fas fa-user" aria-hidden="true"></i>
              </div>

              <div className="field">
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  aria-label="Email"
                  disabled={isSubmitting}
                />
                <i className="fas fa-envelope" aria-hidden="true"></i>
              </div>

              <div className="message">
                <textarea
                  name="message"
                  id="contact-message"
                  placeholder="Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  aria-label="Message"
                  disabled={isSubmitting}
                ></textarea>
                <i className="fas fa-comment-dots" aria-hidden="true"></i>
              </div>
            </div>

            {formStatus.type && (
              <div className={`form-alert ${formStatus.type}`} role="alert">
                <i
                  className={`fas ${
                    formStatus.type === "success"
                      ? "fa-check-circle"
                      : "fa-exclamation-triangle"
                  }`}
                  style={{ marginRight: "0.6rem" }}
                ></i>
                {formStatus.message}
              </div>
            )}

            <div className="button-area">
              <button
                type="submit"
                aria-label="Submit message"
                disabled={isSubmitting}
                style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? "wait" : "pointer" }}
              >
                {isSubmitting ? (
                  <>
                    Sending... <i className="fas fa-spinner fa-spin" aria-hidden="true"></i>
                  </>
                ) : (
                  <>
                    Submit <i className="fa fa-paper-plane" aria-hidden="true"></i>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
