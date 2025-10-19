import React from 'react'
import "./All.css"
import { FaCheck } from "react-icons/fa6";

import "./About.css"
function About() {
    return (
        <section className="about">
            <div className="container">
                <div className="about-content">
                    <div class="about-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/undraw_bookmarks_r6up.svg"
                            alt="Metrics" />
                    </div>
                    <div className="about-text">
                        <h2>About Us</h2>
                        <h3>Our Mission</h3>
                        <p>Eos cumque optio dolores excepturi rerum temporibus magni recusandae eveniet, totam omnis
                            consectetur maxime quibusdam expedia dolorem dolor nobis dicta labore quaerat esse magnam unde,
                            aperiam delectusi At maiores, itaque.</p>
                        <ul className="about-list">
                            <li ><div className="icons"><FaCheck /></div>
                                Laborum enim quasi at modi</li>
                            <li><div className="icons"><FaCheck /></div>
                                Ad at tempore</li>
                            <li><div className="icons"><FaCheck /></div>
                                Labore quaerat esse</li>
                        </ul>
                        <a href="#" className="btn">Learn More</a>
                    </div>

                </div>
            </div >
        </section >

    )
}
export default About

