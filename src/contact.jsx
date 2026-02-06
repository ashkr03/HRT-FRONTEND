import { useNavigate } from "react-router";
import { useState } from 'react';

function Contact() {

  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [Comments, setComments] = useState("");
  const navigate = useNavigate();

  const connect = async (e) => {
    e.preventDefault();  // Form ko submit hone se rokta hai

    // Validation check
    if (!Name.trim() || !Email.trim() || !Comments.trim()) {
      alert("❌ Please fill all fields");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
      alert("❌ Please enter a valid email");
      return;
    }

    const url = "https://hrt-server.onrender.com/HRT-Contact/";

    try {
      let response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ Name, Email, Comments }),
      });

      if (response.ok) {
        alert("✅ Thank you for contacting us!");
        // Form fields ko clear karo
        setName("");
        setEmail("");
        setComments("");
        navigate("/");
      } else {
        const error = await response.json();
        alert("❌ " + error.error);
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("❌ Network error. Please try again.");
    }
  };

  return (
    <section id="contact">
      <h1>Contact Us - We Are Here to Help</h1>
      <p>If you have any questions...</p>
      <h4>Email:</h4>
      <p>support@Demomail.com</p>

      <h2>Contact Form</h2>

      <form id="contact-form" className="contact-form" onSubmit={connect}>
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id="floatingInputName"
            value={Name}
            onChange={(e) => setName(e.target.value)}
            name="name"
            placeholder="Enter Your Name"
            required
          />
          <label htmlFor="floatingInputName">Name</label>
        </div>

        <div className="form-floating mb-3">
          <input
            type="email"
            className="form-control"
            id="floatingInputEmail"
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            placeholder="name@example.com"
            required
          />
          <label htmlFor="floatingInputEmail">Email address</label>
        </div>

        <div className="form-floating">
          <textarea
            className="form-control"
            id="floatingTextarea"
            value={Comments}
            onChange={(e) => setComments(e.target.value)}
            name="description"
            placeholder="Leave a comment here"
            style={{ height: '10rem' }}
            required
          />
          <label htmlFor="floatingTextarea">Comments</label>
        </div>

        <button type="submit" className="btn btn-outline-success">
          Send
        </button>
      </form>
    </section>
  );
}

export default Contact;