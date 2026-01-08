import profileImg from "../assets/pictures/about.avif";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about">
      <img src={profileImg} alt="Profile" />

      <h2>About Me</h2>

      <p>
        My name is Lucas Mello. I am a front-end developer and a
        guitar enthusiast. Over the years, I developed a deep
        interest in electric guitars, especially partscasters and
        customization.
      </p>
        <p className="about-links">
  <a
    href="https://github.com/lucasmello12"
    target="_blank"
    rel="noopener noreferrer"
    className="github-link"
  >
    View my GitHub profile →
  </a>
</p>
      <p>
        This project combines my passion for guitars with my journey
        into front-end development, focusing on UI, state management,
        and user experience.
      </p>
            <Link to="/" className="back-button">
        ← Back to Guitar Builder
      </Link>
    </section>
  );
}

export default About;