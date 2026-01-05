import React, { useState } from 'react'; // 1. useState import karein

function Contact() {
  // 2. Message ke liye state
  const [message, setMessage] = useState(""); 
  const [messageColor, setMessageColor] = useState("");

  // 3. Form submit handle karne ka function
  const handleSubmit = (e) => {
    e.preventDefault();

    // Success message set
    setMessage("Thank you for contacting me!");
    setMessageColor("green");

    // Form reset karne ke liye
    e.target.reset();

    // 2 seconds baad message hatane ke liye
    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <section id="contact">
      <h1>Contact Us - We Are Here to Help</h1>
      <p>If you have any questions...</p>
      <h4>Email:</h4>
      <p>support@Demomail.com</p>

      <h2>Contact Form</h2>

      {/* 4. Message yahan display hoga state ke through */}
      <div id="form-message" style={{ color: messageColor, fontWeight: 'bold' }}>
        {message}
      </div>

      <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
        <div className="form-floating">
          <input type="text" className="form-control" id="floatingInputName" name="name" placeholder="Enter Your Name" required />
          <label htmlFor="floatingInputName">Name</label>
        </div>
        
        <div className="form-floating mb-3">
          <input type="email" className="form-control" id="floatingInputEmail" name="email" placeholder="name@example.com" required />
          <label htmlFor="floatingInputEmail">Email address</label>
        </div>

        <div className="form-floating">
          <textarea className="form-control" id="floatingTextarea" name="description" placeholder="Leave a comment here" style={{ height: '10rem' }} required></textarea>
          <label htmlFor="floatingTextarea">Comments</label>
        </div>

        <button type="submit" className="btn btn-outline-success">Send</button>
      </form>
    </section>
  );
}

export default Contact;
