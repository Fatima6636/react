import React from 'react'
import "./All.css"
import "./HeroSection.css"
function HeroSection() {
    return (
        <section className="hero">
            <div className="container">
                <div className="hero-content">
                    <div className="hero-text">
                        <h1>Make Your Business More Profitable</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam assumenda ea quo cupiditate
                            facere deleniti fuga officia.</p>
                        <a href="#" className="btn">Get Started</a>
                    </div>
                    <div className="hero-image">
                        <img src="/HeroSection.svg" alt="Business Profit" />

                    </div>
                </div>
            </div>
        </section>

    )
}

export default HeroSection
