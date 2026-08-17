import "./Hero.css";
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero">

      <div className="hero-background" />

      <div className="hero-content">

        <p className="hero-eyebrow">
          New Arrival
        </p>

        <h1>
          Discover Our
          <br />
          New Collection
        </h1>

        <p className="hero-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut
          elit tellus, luctus nec ullamcorper mattis.
        </p>

        <button className="hero-button" onClick={() => navigate('/shop')}>
          BUY NOW
        </button>

      </div>

    </section>
  );
};

export default Hero;