import React, { useEffect, useState } from "react";
import Hero from "../../components/Hero/Hero";
import CategoryCard from "../../components/CategoryCard/CategoryCard";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import Banner from "../../components/Banner/Banner";
import BrandSlider from "../../components/BrandSlider/BrandSlider";
import Testimonials from "../../components/Testimonials/Testimonials";
import Newsletter from "../../components/Newsletter/Newsletter";
import { CATEGORIES, PRODUCTS, INSTAGRAM_PHOTOS } from "../../data/products";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";

const InstagramIcon = ({ size = 28, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Home = () => {
  const [newArrivals, setNewArrivals] = useState([]);
  const [trending, setTrending] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Scroll to top
    window.scrollTo(0, 0);

    // Simulate database call latency for skeleton animations
    const timer = setTimeout(() => {
      setNewArrivals(PRODUCTS.filter((p) => p.isNew).slice(0, 4));
      setTrending(PRODUCTS.filter((p) => p.isTrending).slice(0, 4));
      setBestSellers(PRODUCTS.filter((p) => p.isBestseller).slice(0, 4));
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="home-page-wrapper">
      {/* Hero Header */}
      <Hero />

      {/* Categories Section */}
      <section className="home-section container">
        <div className="section-header text-center">
          <span className="section-subtitle">Exquisite Categories</span>
          <h2 className="section-heading">Browse Haute Collections</h2>
        </div>
        <div className="home-categories-grid">
          {CATEGORIES.slice(0, 6).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
        <div className="text-center section-action-btn">
          <Link to="/categories" className="btn btn-secondary">
            View All Categories
          </Link>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="home-section container">
        <div className="section-header-row">
          <div className="section-header-left">
            <span className="section-subtitle">Latest Drops</span>
            <h2 className="section-heading">New Arrivals</h2>
          </div>
          <Link to="/new-arrivals" className="btn-text">
            See All Arrivals
          </Link>
        </div>
        <ProductGrid products={newArrivals} isLoading={isLoading} />
      </section>

      {/* Seasonal Campaign Split Section */}
      <section className="seasonal-split-section">
        <div className="seasonal-split-grid">
          <div className="seasonal-split-col text-panel">
            <span className="section-subtitle font-light">
              VALENTINA ATELIER
            </span>
            <h2 className="seasonal-title">
              The Summer-to-Autumn Transitional Wardrobe
            </h2>
            <p className="seasonal-text">
              Embrace soft layering with lightweight knits, open-collar blazers,
              and luxury silk scarves. Designed to breathe on warm afternoons
              and wrap warm on cool coastal nights.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Discover Wardrobe
            </Link>
          </div>
          <div className="seasonal-split-col image-panel">
            <img
              src="https://cdn-images.farfetch-contents.com/32/75/43/27/32754327_63220299_1000.jpg"
              alt="Transitional luxury abaya wardrobe styling"
              className="seasonal-img"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="home-section container">
        <div className="section-header-row">
          <div className="section-header-left">
            <span className="section-subtitle">High Demand</span>
            <h2 className="section-heading">Trending Right Now</h2>
          </div>
          <Link to="/shop" className="btn-text">
            View Shop
          </Link>
        </div>
        <ProductGrid products={trending} isLoading={isLoading} />
      </section>

      {/* Limited Time Offers (Countdown Banner) */}
      <div className="container">
        <Banner />
      </div>

      {/* Best Sellers Section */}
      <section className="home-section container">
        <div className="section-header-row">
          <div className="section-header-left">
            <span className="section-subtitle">Auteur Favourites</span>
            <h2 className="section-heading">Best Sellers</h2>
          </div>
          <Link to="/best-sellers" className="btn-text">
            View All Favourites
          </Link>
        </div>
        <ProductGrid products={bestSellers} isLoading={isLoading} />
      </section>

      {/* Luxury brand sliders */}
      <BrandSlider />

      {/* Testimonials */}
      <Testimonials />

      {/* Instagram Gallery Grid */}
      <section className="home-section instagram-gallery-section">
        <div className="container text-center section-header">
          <span className="section-subtitle">Social Feed</span>
          <h2 className="section-heading">#VALENTINAMuse</h2>
          <p className="insta-feed-text">
            Follow our digital journal on Instagram for style looks and runway
            releases.
          </p>
        </div>

        <div className="instagram-grid">
          {INSTAGRAM_PHOTOS.map((photo, idx) => (
            <div key={idx} className="instagram-item">
              <img
                src={photo}
                alt={`Instagram visual ${idx}`}
                className="instagram-img"
                loading="lazy"
              />
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="instagram-overlay"
                aria-label="Visit Instagram"
              >
                <InstagramIcon size={28} className="insta-icon" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <Newsletter />
    </div>
  );
};

export default Home;
