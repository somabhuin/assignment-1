
import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>My Portfolio</h2>
      <div>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#education">Education</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

function Header() {
  return (
    <header id="home" className="hero">
      <h1>Hello, I'm Your Name</h1>
      <h3>React Developer | Student</h3>
      <p>Welcome to my personal portfolio website!</p>
    </header>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <p>
        I am a passionate student interested in web development
        and technology. I enjoy learning new skills and creating
        creative websites.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <p>Currently pursuing my education.</p>
      <p>Interested in Computer Science and Web Development.</p>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills">
      <h2>My Skills</h2>
      <div className="skills">
        <span>HTML</span>
        <span>CSS</span>
        <span>JavaScript</span>
        <span>React</span>
        <span>Git</span>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>Email: somabhuin127@gmail.com</p>
      <p>Phone: 8116825005</p>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 My Portfolio. All Rights Reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
