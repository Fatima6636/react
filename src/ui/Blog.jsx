import React from 'react'
import "./All.css"
import "./Blog.css"
function Blog() {
    return (
        <div className="container">
            <div className="section-header">
                <h2>Blog Posts</h2>
            </div>

            <div className="blog-grid">
                <article className="blog-post">
                    <div className="post-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/img_1.jpg" alt="Business Strategy" />
                    </div>
                    <div className="post-content">
                        <h3 className="post-title">Make Your Business More Profitable</h3>

                        <div className="post-meta">
                            <span className="post-author">Ham Brook</span>
                            <span className="post-date">Jan 18, 2019</span>
                            <span className="post-category">News</span>
                        </div>
                        <p className="post-excerpt">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi
                            nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.
                        </p>
                        <a href="#" className="read-more">Continue Reading</a>
                    </div>
                </article>

                <article className="blog-post">
                    <div className="post-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/img_2.jpg" alt="Business Growth" />
                    </div>
                    <div className="post-content">
                        <h3 className="post-title">Make Your Business More Profitable</h3>

                        <div className="post-meta">
                            <span className="post-author">James Phelps</span>
                            <span className="post-date">Jan 18, 2019</span>
                            <span className="post-category">News</span>
                        </div>
                        <p className="post-excerpt">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi
                            nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.
                        </p>
                        <a href="#" className="read-more">Continue Reading</a>
                    </div>
                </article>

                <article className="blog-post">
                    <div className="post-image">
                        <img src="https://preview.colorlib.com/theme/imagine/images/img_3.jpg" alt="Business Success" />
                    </div>
                    <div className="post-content">
                        <h3 className="post-title">Make Your Business More Profitable</h3>

                        <div className="post-meta">
                            <span className="post-author">James Phelps</span>
                            <span className="post-date">Jan 18, 2019</span>
                            <span className="post-category">News</span>
                        </div>
                        <p className="post-excerpt">Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus eligendi
                            nobis ea maiores sapiente veritatis reprehenderit suscipit quaerat rerum voluptatibus a eius.
                        </p>
                        <a href="#" className="read-more">Continue Reading</a>
                    </div>
                </article>
            </div>
        </div>
    )
}

export default Blog
