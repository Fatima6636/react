import React from 'react'
import { RiArrowDropDownLine } from "react-icons/ri";
import "./All.css"
import "./Navbar.css"
function Navbar() {
    return (
        <header>
            <div className="container">
                <nav className="navbar">
                    <div className="logo">Imagine.</div>
                    <ul className="nav-links">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Features</a></li>
                        <li className="dropdown">
                            <a href="#">About Us < RiArrowDropDownLine />
                            </a>
                            <ul class="dropdown-content">
                                <li><a href="#">Our Team</a></li>
                                <li><a href="#">More Link</a></li>
                            </ul>
                        </li>
                        <li><a href="#">Testimonials</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                    <div className="mobile-menu">
                        <i className="fas fa-bars"></i>
                    </div>
                </nav>
            </div>
        </header>
    )
}

export default Navbar
