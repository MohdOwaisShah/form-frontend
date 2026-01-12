import React, { useState } from "react";
import "../styles/ContactForm.css";
import axios from "axios";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    userName: "",
    userNumber: "",
    userMessage: "",
  });

  // add the form data to formData state
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // add formData to the backend /add 
  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post("https://form-back-end-1.onrender.com/add", { form_data: formData })
      .then((result) => {
        if (result.status === 200) {
          // clear all fields
          alert("contact form submitted successfully!!")
          setFormData({
            userName: "",
            userNumber: "",
            userMessage: "",
          });
        }
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="form-container">
      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Contact Form</h2>

        <input
          type="text"
          name="userName"
          placeholder="Enter your name"
          className="form-input"
          value={formData.userName}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="userNumber"
          placeholder="Enter your number"
          className="form-input"
          value={formData.userNumber}
          onChange={handleChange}
          required
        />
        <textarea
          name="userMessage"
          placeholder="Enter your message"
          className="form-textarea"
          value={formData.userMessage}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="form-button">
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;

