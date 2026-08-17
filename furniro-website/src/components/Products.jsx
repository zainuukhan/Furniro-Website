import "./Products.css";
import { useNavigate } from 'react-router-dom';

import {
  Share2,
  GitCompareArrows,
  Heart,
} from "lucide-react";

import syltherineImage from "../assets/syltherine.webp";
import leviosaImage from "../assets/leviosa.webp";
import lolitoImage from "../assets/lolito.webp";
import respiraImage from "../assets/respira.webp";
import grifoImage from "../assets/grifo.webp";
import muggoImage from "../assets/muggo.webp";
import pingkyImage from "../assets/pingky.webp";
import pottyImage from "../assets/potty.webp";


const products = [
  {
    id: 1,
    name: "Syltherine",
    category: "Stylish cafe chair",
    price: "Rp 2.500.000",
    oldPrice: "Rp 3.500.000",
    image: syltherineImage,
    discount: "-30%",
  },

  {
    id: 2,
    name: "Leviosa",
    category: "Stylish cafe chair",
    price: "Rp 2.500.000",
    image: leviosaImage,
  },

  {
    id: 3,
    name: "Lolito",
    category: "Luxury big sofa",
    price: "Rp 7.000.000",
    oldPrice: "Rp 14.000.000",
    image: lolitoImage,
    discount: "-50%",
  },

  {
    id: 4,
    name: "Respira",
    category: "Outdoor bar table and stool",
    price: "Rp 500.000",
    image: respiraImage,
    isNew: true,
  },

  {
    id: 5,
    name: "Grifo",
    category: "Night lamp",
    price: "Rp 1.500.000",
    image: grifoImage,
  },

  {
    id: 6,
    name: "Muggo",
    category: "Small mug",
    price: "Rp 150.000",
    image: muggoImage,
    isNew: true,
  },

  {
    id: 7,
    name: "Pingky",
    category: "Cute bed set",
    price: "Rp 7.000.000",
    oldPrice: "Rp 14.000.000",
    image: pingkyImage,
    discount: "-50%",
  },

  {
    id: 8,
    name: "Potty",
    category: "Minimalist flower pot",
    price: "Rp 500.000",
    image: pottyImage,
    isNew: true,
  },
];


const Products = () => {

  const navigate = useNavigate();
  
  return (
    <section className="products-section">

      <div className="products-container">

        {/* Section Title */}

        <h2 className="products-title">
          Our Products
        </h2>


        {/* Products Grid */}

        <div className="products-grid">

          {products.map((product) => (
            <article
              className="product-card"
              key={product.id}
            >

              {/* Product Image */}

              <div className="product-image-container">

                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                />


                {/* Discount Badge */}

                {product.discount && (
                  <span className="product-badge product-discount">
                    {product.discount}
                  </span>
                )}


                {/* New Badge */}

                {product.isNew && (
                  <span className="product-badge product-new">
                    New
                  </span>
                )}


                {/* Hover Overlay */}

                <div className="product-overlay">

                  <button className="add-cart-button">
                    Add to cart
                  </button>

                  <div className="product-actions">

                    <button>
                      <Share2 size={15} />
                      <span>Share</span>
                    </button>

                    <button>
                      <GitCompareArrows size={15} />
                      <span>Compare</span>
                    </button>

                    <button>
                      <Heart size={15} />
                      <span>Like</span>
                    </button>

                  </div>

                </div>

              </div>


              {/* Product Information */}

              <div className="product-info">

                <h3 className="product-name">
                  {product.name}
                </h3>

                <p className="product-category">
                  {product.category}
                </p>

                <div className="product-prices">

                  <span className="product-price">
                    {product.price}
                  </span>

                  {product.oldPrice && (
                    <span className="product-old-price">
                      {product.oldPrice}
                    </span>
                  )}

                </div>

              </div>

            </article>
          ))}

        </div>


        {/* Show More */}

        <div className="products-show-more">

          <button className="show-more-button" onClick={() => navigate('/shop')}>
            Show More
          </button>

        </div>

      </div>

    </section>
  );
};

export default Products;