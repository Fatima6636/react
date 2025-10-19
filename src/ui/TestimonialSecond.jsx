import React from 'react'
import "./All.css"
import "./Testimonial.css"
function TestimonialSecond() {
    return (

        <section className="testimonial-second">
            <div className="container">
                <div className="testimonial-content">

                    <div className="testimonial-text">
                        <h2>Communicate and gather feedback</h2>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem neque nisi architecto autem
                            molestias corrupti officia veniam.</p>
                        <div className="testimonial-profile">
                            <div className="testimonial-image">

                                <img src="https://preview.colorlib.com/theme/imagine/images/person_1.jpg"
                                    alt="Grey Simpson" />
                                <div className="profile-info">
                                    <h4>Grey Simpson</h4>
                                    <p>Co-Founder, XYZ Inc.</p>
                                </div>
                            </div>
                            <p className="quote">
                                "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ducimus vitae ipsa asperiores
                                inventore aperiam iure?"
                            </p>

                        </div>
                    </div>
                    <div className="testimonial-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/undraw_metrics_gtu7.svg"
                            alt="Gift Card" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default TestimonialSecond
