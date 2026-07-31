import React from 'react';
import { NavLink } from 'react-router-dom';
import { CATEGORIES } from '../../data/products';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="sub-navbar hide-tablet">
      <div className="container sub-navbar-container">
        <ul className="categories-menu">
          <li>
            <NavLink to="/shop" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} end>
              All Products
            </NavLink>
          </li>
          {CATEGORIES.map((cat) => (
            <li key={cat.id}>
              <NavLink 
                to={`/shop?category=${cat.id}`} 
                className="nav-item"
              >
                {cat.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
