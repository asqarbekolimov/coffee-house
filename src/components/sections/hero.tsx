import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="enjoy">
      <div className="container">
        <div className="hero_content">
          <video
            className="hero_image"
            src="/video/bg-video.mp4"
            autoPlay
            muted
            loop
            poster="/images/img-hero.png"
          ></video>

          <div className="hero_info">
            <h1 className="heading-1 hero_title">
              <span className="heading-1 accent">Enjoy</span> premium coffee at
              our charming cafe
            </h1>
            <p className="body-medium">
              With its inviting atmosphere and delicious coffee options, the
              Coffee House Resource is a popular destination for coffee lovers
              and those seeking a warm and inviting space to enjoy their
              favorite beverage.
            </p>
            <Link to="/menu" className="hero_btn">
              <span className="link-button">Menu</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
