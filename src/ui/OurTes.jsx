import React from 'react'
import "./All.css"
import "./OurTes.css"
function OurTes() {
    return (
        <div className="body">
            <section className="testimonials-section">

                <h2>Testimonials</h2>

                <div className="testimonial-card">
                    <div className="profile-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_4.jpg" alt="Robert Aguilar" />
                    </div>



                    <p className="quote">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur unde reprehenderit aperiam
                        quaerat
                        fugiat repudiandae explicabo animi minima fuga beatae illum eligendi incidunt consequatur. Amet
                        dolores
                        excepturi earum unde iusto.
                    </p>

                    <h3 className="author">Robert Aguilar</h3>

                </div>

                <div className="navigation">
                    <div className="nav-dot active"></div>
                    <div className="nav-dot"></div>
                    <div className="nav-dot"></div>
                </div>
            </section >
        </div>
    )
}

export default OurTes
