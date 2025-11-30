import React from "react";
import { FaEnvelopeOpen } from "react-icons/fa";
import { BsEnvelopeFill } from "react-icons/bs";
import { MdOutlinePhoneInTalk } from "react-icons/md";
import { IoLocation } from "react-icons/io5";
// import "./contact.css";

function Contact() {
  return (
    <>
      <div className="contact-container">
        {/* LEFT SIDE */}
        <div className="contact-left">
          <h2 className="msg-title">
            Send us a message
            <FaEnvelopeOpen className="msg-icon" />
          </h2><br />

          <p className="msg-text">
            Feel free to reach out through contact form or find our contact information
            below. Your feedback, questions, and suggestions are important to us as we
            strive to provide exceptional service to our university community.
          </p><br />

          <h4 className="contact-line">
            <BsEnvelopeFill className="icon-blue" /> Contact@GreatStack.dev
          </h4><br />

          <h4 className="contact-line">
            <MdOutlinePhoneInTalk className="icon-blue" /> +1 123-456-7890
          </h4><br />

          <h4 className="contact-line">
            <IoLocation className="icon-blue" /> 77 Massachusetts Ave, Cambridge MA 02139,
            United States
          </h4>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="contact-right">
          <label>Your name</label>
          <input type="text" placeholder="Enter your name" />

          <label>Phone Number</label>
          <input type="text" placeholder="Enter your mobile number" />

          <label>Your Email</label>
          <input type="email" placeholder="Enter your email id" />

          <label>Write your messages here</label>
          <textarea placeholder="Enter your message"></textarea>
        </div>
      </div>
       <button className="btn2">
           Submit now<span>→</span>
        </button><br /><br />
    </>
  );
}

export default Contact;
