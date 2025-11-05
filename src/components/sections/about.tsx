const AboutSection = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about_container">
          <h2 className="heading-2">
            Resource is
            <span className="heading-2 accent">the perfect and cozy place</span>
            where you can enjoy a variety of hot beverages, relax, catch up with
            friends, or get some work done.
          </h2>
          <div className="images">
            <div className="column-1">
              <div className="image-wrapper">
                <img src="/images/about-1.png" alt="About image 1" />
              </div>
              <div className="image-wrapper">
                <img src="/images/about-2.png" alt="About image 2" />
              </div>
            </div>
            <div className="column-2">
              <div className="image-wrapper">
                <img src="/images/about-3.png" alt="About image 3" />
              </div>
              <div className="image-wrapper">
                <img src="/images/about-4.png" alt="About image 4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
