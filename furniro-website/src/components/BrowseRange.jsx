import "./BrowseRange.css";

import diningImage from "../assets/dining.webp";
import livingImage from "../assets/living.webp";
import bedroomImage from "../assets/bedroom.webp";

const BrowseRange = () => {
  const categories = [
    {
      id: 1,
      name: "Dining",
      image: diningImage,
    },
    {
      id: 2,
      name: "Living",
      image: livingImage,
    },
    {
      id: 3,
      name: "Bedroom",
      image: bedroomImage,
    },
  ];

  return (
    <section className="browse-range">

      <div className="browse-range-container">

        {/* Section Header */}
        <div className="browse-range-header">

          <h2 className="browse-range-title">
            Browse The Range
          </h2>

          <p className="browse-range-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

        </div>


        {/* Categories */}
        <div className="browse-range-grid">

          {categories.map((category) => (
            <a
              href={`/shop?category=${category.name.toLowerCase()}`}
              className="range-card"
              key={category.id}
            >

              <div className="range-image-wrapper">
                <img
                  src={category.image}
                  alt={category.name}
                  className="range-image"
                />
              </div>

              <h3 className="range-card-title">
                {category.name}
              </h3>

            </a>
          ))}

        </div>

      </div>

    </section>
  );
};

export default BrowseRange;