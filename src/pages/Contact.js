
import React from 'react';

function Contact() {
  return (
    <div className="container mt-5">
      <h1 className="mb-4">Contact Us</h1>
      <section>
        <h2>Send us a message</h2>
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name:</label>
            <input type="text" className="form-control" id="name" name="name" required />
          </div>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email:</label>
            <input type="email" className="form-control" id="email" name="email" required />
          </div>
          <div className="mb-3">
            <label htmlFor="message" className="form-label">Message:</label>
            <textarea className="form-control" id="message" name="message" rows="5" required></textarea>
          </div>
          <button type="submit" className="btn btn-primary">Send</button>
        </form>
      </section>
    </div>
  );
}

export default Contact;
