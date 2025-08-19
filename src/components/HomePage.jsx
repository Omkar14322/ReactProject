import React from "react";
import "./HomePage.css"; 
import { Link } from "react-router-dom";



const trendingItems = [
  { name: "Chair Covers", img: "/image/custom-chairs.jpg",alt:"chair Covers", link: "#" },
  { name: "Custom Tarps", img: "/images/custom-tarps.jpg", link: "#" },
  { name: "Custom Covers", img: "/images/custom-covers.jpg", link: "#" },
  { name: "Outdoor Cushion Covers", img: "/images/outdoor-cushion-covers.jpg", link: "#" },
  { name: "Grill Covers", img: "/images/grill-covers.jpg", link: "#" },
];

export default function HomePage() {
  return (
    <div>
      {/* Top Bar */}
      <header className="top-bar">
        <div className="container">
          <div className="left">
            <span>FREE SHIPPING on all orders over $99</span>
          </div>
          <div className="right">
            <button>Request a Quote</button>
            <span>Chat Now</span>
          </div>
        </div>
      </header>

      {/* Navigation */}

      <nav className="main-nav container">
        <div className="logo">Covers & All</div>
        <ul className="nav-links">


  <ul>
<li className="dropdown">
     <Link to="#">All Products ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Chair Covers</Link></li>
        <li><Link to="#">Custom Tarps</Link></li>
        <li><Link to="#">Grill Covers</Link></li>
      </ul>
    </li>
 <li className="dropdown">
      <Link to="#">Patio Furniture Covers ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Sofa Covers</Link></li>
        <li><Link to="#">Table Covers</Link></li>
        <li><Link to="#">Patio Covers</Link></li>
      </ul>
    </li>

     <li className="dropdown">
      <Link to="#">Grill & Heating Covers ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Sofa Covers</Link></li>
        <li><Link to="#">Table Covers</Link></li>
        <li><Link to="#">Patio Covers</Link></li>
      </ul>
    </li>

     <li className="dropdown">
      <Link to="#">Cushion & Pillow Covers ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Sofa Covers</Link></li>
        <li><Link to="#">Table Covers</Link></li>
        <li><Link to="#">Patio Covers</Link></li>
      </ul>
    </li>

     <li className="dropdown">
      <Link to="#">Solar Shades ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Sofa Covers</Link></li>
        <li><Link to="#">Table Covers</Link></li>
        <li><Link to="#">Patio Covers</Link></li>
      </ul>
    </li>

    <li className="dropdown">
      <Link to="#">Custom Covers ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Outdoor Cushion Covers</Link></li>
        <li><Link to="#">Car Covers</Link></li>
      </ul>
    </li>
   
    <li className="dropdown">
      <Link to="#">Tarps & Curtain ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">Car Covers</Link></li>
        <li><Link to="#">Bike Covers</Link></li>
      </ul>
    </li>
    <li className="dropdown">
      <Link to="#">Car Covers ▾</Link>
      <ul className="dropdown-menu">
        <li><Link to="#">BBQ Covers</Link></li>
        <li><Link to="#">Fire Pit Covers</Link></li>
      </ul>
    </li>
   
  </ul>

  </ul>
        


  {/* First Row - Main Links */}

    

  <div className="nav-right">
    <span>My Cart</span>
    <span>My Account</span>
  </div>
</nav>



      {/* Hero Section */}
      <section className="hero container">
        <h1>
          Shop for High-Quality Outdoor Furniture Covers, Cushion Covers, Car Covers, Grill Covers, Tarps, and More.
        </h1>
        <ul className="hero-icons">
          <li>Custom made</li>
          <li>24x7 support</li>
          <li>Market leader</li>
          <li>1 Million+ customers</li>
        </ul>
        <div className="hero-promo">
          <span>Summer in Full Cover</span>
          <div className="countdown">Offer valid through August 28, 2025</div>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Trending Categories */}
     


      <section className="trending container">
        <h2>Trending Custom Protection Choices</h2>
        <div className="trending-grid">
          {trendingItems.map((item) => (
            <a href={item.link} key={item.name} className="trending-item">
              <img src={item.img} alt={item.name} />
              <span>{item.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer container">
        <div className="footer-sections">
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Our Blog</a></li>
              <li><a href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Help & Policies</h4>
            <ul>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Return Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2025 Covers & All. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
