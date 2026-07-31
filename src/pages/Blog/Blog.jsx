import React, { useEffect } from 'react';
import { BLOG_POSTS } from '../../data/products';
import { ArrowRight, Calendar, User } from 'lucide-react';
import './Blog.css';

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="blog-page container animate-fade-in">
      <div className="blog-header text-center">
        <span className="section-subtitle">Auteur Journal</span>
        <h1 className="blog-heading">Runway & Style News</h1>
        <p className="blog-intro">
          Insights into haute couture seasonal transitions, manufacturing processes of mulberry silk wrap designs, and classical layering guides.
        </p>
      </div>

      <div className="blog-posts-list">
        {BLOG_POSTS.map((post) => (
          <article key={post.id} className="blog-post-card">
            <div className="post-img-wrap">
              <img src={post.image} alt={post.title} className="post-img" loading="lazy" />
            </div>

            <div className="post-details">
              <div className="post-meta-row">
                <span className="meta-item">
                  <Calendar size={14} /> {post.date}
                </span>
                <span className="meta-item">
                  <User size={14} /> By {post.author}
                </span>
              </div>

              <h2 className="post-title">{post.title}</h2>
              <p className="post-summary">{post.summary}</p>
              
              <button 
                onClick={() => alert(`Journal Article "${post.title}" is a demo read. Full text integration is coming soon.`)}
                className="btn-text read-more-btn"
              >
                Read Journal Entry
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
