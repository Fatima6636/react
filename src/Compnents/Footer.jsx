import React from 'react'
import "./All.css"
import "./Footer.css"
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
function Footer() {
    return (
        <footer class="container">

            <ul class="footer-links">
                <li> <a href="#"><FaFacebookF />
                </a>
                </li>
                <li> <a href="#"><FaTwitter />
                </a></li>
                <li><a href="#"><FaInstagram /> </a></li>
                <li><a href="#"><FaLinkedinIn />
                </a></li>
                <li><a href="#"><FaPinterest />
                </a></li>
            </ul>

            <div class="footer-bottom">
                <p>Copyright ©2025 All rights reserved | This template is made with <span><FaHeart />
                </span>
                    by <a href="https://colorlib.com" class="colorlib-link">Colorlib</a></p>
            </div>
        </footer>
    )
}

export default Footer
