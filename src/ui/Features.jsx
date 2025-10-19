import React from 'react'
import "./All.css"
import { HiArrowPathRoundedSquare } from "react-icons/hi2";
import { MdStoreMallDirectory } from "react-icons/md";
import { IoBasket } from "react-icons/io5";
import { TbRestore } from "react-icons/tb";
import { MdOutlineSentimentSatisfied } from "react-icons/md";
import { MdPower } from "react-icons/md";

import "./Features.css"
function Features() {
    return (

        <section clasNames="features">
            <div className="container">
                <div className="section-title">
                    <h2>Imagine Features</h2>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga quos quaerat sapiente nam, id vero.
                    </p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">
                            <HiArrowPathRoundedSquare />
                        </div>
                        <h3>Marketing Consulting</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <MdStoreMallDirectory />

                        </div>
                        <h3>Market Analysis</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <IoBasket />

                        </div>
                        <h3>Easy Purchase</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <TbRestore />

                        </div>
                        <h3>Free Updates</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <MdOutlineSentimentSatisfied />
                        </div>
                        <h3>100% Satisfied</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">
                            <MdPower />

                        </div>
                        <h3>Easy Plugin</h3>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis quis molestiae vitae
                            eligendi at.</p>
                        <a href="#" className="learn-more">Learn More</a>
                    </div>
                </div>
            </div>
        </section>

    )
}

export default Features
