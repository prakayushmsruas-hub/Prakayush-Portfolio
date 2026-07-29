import "./About.css";

function About() {
  return (
    <section id="about" className="about-section">

      <h2>About Me</h2>

      <div className="about-container">

        <figure className="about-image">
          <img
            src="/my img.jpg"
            alt="Prakayush's Profile"
            className="my-photo"
          />

          <figcaption>
            Prakayush | Web Developer
          </figcaption>
        </figure>

        <div className="about-content">

          <h3>Web Developer & AIML Student</h3>

          <p>
            I'm a <strong>web developer</strong> passionate about creating
            interactive, responsive and user-friendly websites.
          </p>

          <p>
            I enjoy learning new technologies and building projects that
            improve my programming and problem-solving skills. I'm currently
            exploring modern web development with React while also developing
            my skills in Artificial Intelligence and Machine Learning.
          </p>

          <div className="about-info">

            <div className="info-card">
              <span className="info-icon">📍</span>
              <h4>Location</h4>
              <p>Bengaluru, India</p>
            </div>

            <div className="info-card">
              <span className="info-icon">💻</span>
              <h4>Experience</h4>
              <p>Learning & Building</p>
            </div>

            <div className="info-card">
              <span className="info-icon">🎯</span>
              <h4>Focus</h4>
              <p>Web Development & AIML</p>
            </div>

          </div>

          <a href="#contact" className="hire-btn">
            Hire Me
          </a>

        </div>

      </div>

    </section>
  );
}

export default About;