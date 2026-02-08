import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Contact.css';

const Contact = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [contentRef, contentVisible] = useScrollAnimation({ threshold: 0.2 });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-in' : ''}`}>Get In Touch</h2>
        <div ref={contentRef} className={`contact-content ${contentVisible ? 'animate-in' : ''}`}>
          <div className="contact-info">
            <h3>Let's Connect</h3>
            <p>
              Thank you for viewing my OJT portfolio! I'm open to opportunities and would
              love to connect with fellow professionals, potential employers, or anyone
              interested in creative design work. Feel free to reach out through the contact
              form or connect with me on LinkedIn.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <strong>Email:</strong>
                <a href="mailto:your.email@example.com">your.email@example.com</a>
              </div>
              <div className="contact-item">
                <strong>Location:</strong>
                <span>Metro Manila, Philippines</span>
              </div>
            </div>
            <div className="social-links">
              <a href="https://www.linkedin.com/in/selwyn-delacruz/" className="social-link" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://facebook.com/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://instagram.com/yourprofile" className="social-link" target="_blank" rel="noopener noreferrer">Instagram</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Your message..."
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
