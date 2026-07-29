import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-about">
          <h2>PK</h2>

          <p>
            Web Developer & AIML student passionate about building
            interactive websites and learning new technologies.
          </p>
        </div>


        {/* Navigation */}
        <div className="footer-section">

          <h3>Navigation</h3>

          <nav className="footer-nav">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>

        </div>


        {/* Social Links */}
        <div className="footer-section">

          <h3>Connect</h3>

          <div className="footer-social">

            <a
              href="https://github.com/prakayushmsruas-hub"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/prakayush-kumar-37a1b63b8/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>

          </div>

        </div>

      </div>


      {/* Bottom */}
      <div className="footer-bottom">

        <p>
          &copy; {currentYear} Prakayush Kumar. All rights reserved.
        </p>

        <p>Built with React ❤️</p>

      </div>

    </footer>
  );
}

export default Footer;