import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section about-me" id="about">
      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">About Me</h2>
          <div className="about-divider"></div>
        </div>
        
        <div className="about-content">
          <div className="about-text">
            <p className="about-paragraph">
              I'm <strong>Abdullah</strong> — a Full-Stack Developer who transforms complex ideas into fast, secure, and scalable software solutions. With deep expertise in <strong>.NET Core</strong>, <strong>FastAPI</strong>, and <strong>React</strong>, I architect high-performance systems that drive real business value.
            </p>
            
            <p className="about-paragraph">
              From engineering robust microservices platforms and real-time web systems to building AI-powered applications, I don't just write code — I engineer solutions that are clean, maintainable, and built to scale. Every system I build follows enterprise-grade best practices with security, performance, and maintainability at its core.
            </p>
            
            <p className="about-paragraph">
              Whether you need a high-performance REST API, a polished and responsive frontend, or a complete end-to-end product, I bring technical precision, architectural excellence, and a commitment to delivering results that exceed expectations.
            </p>

            <div className="about-stats">
              <div className="stat-item">
                <h4>3+</h4>
                <p>Years of Dev</p>
              </div>
              <div className="stat-item">
                <h4>15+</h4>
                <p>Projects Shipped</p>
              </div>
              <div className="stat-item">
                <h4>100%</h4>
                <p>Client Satisfaction</p>
              </div>
            </div>
          </div>

          <div className="about-highlights">
            <div className="highlight-card">
              <h3>Specializations</h3>
              <ul>
                <li>Microservices Architecture</li>
                <li>Full-Stack Development</li>
                <li>High-Performance APIs</li>
                <li>Real-time Systems</li>
              </ul>
            </div>
            
            <div className="highlight-card">
              <h3>Core Stack</h3>
              <ul>
                <li><strong>.NET Core</strong> & ASP.NET</li>
                <li><strong>FastAPI</strong> & Python</li>
                <li><strong>React</strong> & TypeScript</li>
                <li><strong>PostgreSQL</strong> & Databases</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
