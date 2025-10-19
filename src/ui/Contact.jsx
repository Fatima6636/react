import React from 'react'
import "./All.css"
import "./Contact.css"
function Contact() {
    return (
        <section className="contact">
            <div className="container">
                <div className="section-title">
                    <h2>Contact Us</h2>
                </div>
                <form className="contact-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label for="firstName">First Name</label>
                            <input type="text" id="firstName" className="form-control" />
                        </div>
                        <div className="form-group">
                            <label for="lastName">Last Name</label>
                            <input type="text" id="lastName" className="form-control" />
                        </div>
                    </div>
                    <div className="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" className="form-control" />
                    </div>
                    <div className="form-group">
                        <label for="subject">Subject</label>
                        <input type="text" id="subject" className="form-control" />
                    </div>
                    <div className="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" className="form-control" rows="5" placeholder="Your message"></textarea>
                    </div>
                    <button type="submit" className="btn">Send Message</button>
                </form>
            </div>
        </section>
    )
}

export default Contact
