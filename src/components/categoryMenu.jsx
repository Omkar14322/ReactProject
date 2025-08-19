import React from "react";
import "./CategoryMenu.css";

function CategoryMenu() {
  return (
    <div className="category-menu">
      <ul>
        <li>
          All Products
          <div className="dropdown">
            <a href="#">Product 1</a>
            <a href="#">Product 2</a>
          </div>
        </li>
        <li>
          Patio Furniture Covers
          <div className="dropdown">
            <a href="#">Chair Covers</a>
            <a href="#">Table Covers</a>
          </div>
        </li>
        <li>
          Grill & Heating Covers
          <div className="dropdown">
            <a href="#">Gas Grill Covers</a>
            <a href="#">Electric Grill Covers</a>
          </div>
        </li>
        <li>
          Cushion & Pillow Covers
          <div className="dropdown">
            <a href="#">Indoor</a>
            <a href="#">Outdoor</a>
          </div>
        </li>
        <li>Solar Shades</li>
        <li>
          Custom Covers
          <div className="dropdown">
            <a href="#">Custom Size</a>
            <a href="#">Custom Design</a>
          </div>
        </li>
        <li>Tarps & Curtains</li>
        <li>Car Covers</li>
      </ul>
    </div>
  );
}

export default CategoryMenu;
