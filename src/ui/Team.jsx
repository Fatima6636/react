import React from 'react'
import "./All.css"
import "./Team.css"
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
function Team() {
    return (
        <section className="team">
            <div className="section-title">
                <h2>Our Team</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga quos quaerat sapiente nam, id vero.
                </p>
            </div>
            <div className="team-grid">
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_1.jpg" alt="Cloe Marena" />
                        <div className="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="team-info">
                        <h3>Cloe Marena</h3>
                        <span>PRESIDENT</span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                            doloribus perspiciatis ipsa modi accusantium repellat.</p>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_2.jpg" alt="John Rooster" />
                        <div className="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="team-info">
                        <h3>John Rooster</h3>
                        <span>MARKETING</span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                            doloribus perspiciatis ipsa modi accusantium repellat.</p>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_3.jpg" alt="Will Turner" />
                        <div class="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="team-info">
                        <h3>Will Turner</h3>
                        <span>MARKETING</span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                            doloribus perspiciatis ipsa modi accusantium repellat.</p>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_4.jpg" alt="Will Turner" />
                        <div className="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="team-info">
                        <h3>Nicolas Stainer
                        </h3>
                        <span>Financing</span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                            doloribus perspiciatis ipsa modi accusantium repellat.</p>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_5.jpg" alt="Will Turner" />
                        <div className="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                    </div>
                    <div className="team-info">
                        <h3> George Brook
                        </h3>
                        <span>Founder
                        </span>
                        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                            doloribus perspiciatis ipsa modi accusantium repellat.</p>
                    </div>
                </div>
                <div className="team-card">
                    <div className="team-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/person_6.jpg" alt="Will Turner" />
                        <div className="team-overlay">
                            <a href="#"><FaFacebookF />
                            </a>
                            <a href="#"><FaTwitter />
                            </a>
                            <a href="#"><FaInstagram />
                            </a>
                        </div>
                        <div className="team-info">
                            <h3>Emely Hopson
                            </h3>
                            <span>MARKETING</span>
                            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatum excepturi corporis qui
                                doloribus perspiciatis ipsa modi accusantium repellat.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

    )
}
export default Team