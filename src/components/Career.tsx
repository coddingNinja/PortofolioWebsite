import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>.NET Core & Microservices Developer</h4>
                <h5>NKU Technologies</h5>
              </div>
              <h3>Current</h3>
            </div>
            <p>
              Engineering scalable, production-ready microservices using <strong>.NET Core</strong> and event-driven architecture. Designing robust REST APIs following clean architecture principles, enforcing JWT-based authentication and role-based authorization, and optimizing database performance — building systems that are fast, secure, and built to scale.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content Migration Executive</h4>
                <h5>ChatPandas</h5>
              </div>
              <h3>2024 – 2025</h3>
            </div>
            <p>
              Oversaw large-scale content and data migration for digital platforms, ensuring 100% data integrity throughout the process. Bridged technical and non-technical teams to streamline workflows, reduce turnaround time, and maintain quality standards across complex, high-volume migration projects.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web Development Intern</h4>
                <h5>A+ Code Solutions</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built real-world, full-stack web applications using <strong>.NET Core</strong>, <strong>ASP.NET Identity</strong>, and <strong>Entity Framework</strong>. Delivered responsive, user-friendly UIs with HTML, CSS, and Bootstrap, and implemented RESTful APIs with database-driven features — turning ideas into fully functional, deployable products.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer — Final Year Project</h4>
                <h5>PUCIT · TutorHub Microservices Platform</h5>
              </div>
              <h3>2025 – 2026</h3>
            </div>
            <p>
              Architected an enterprise-grade tutor-student management platform using <strong>.NET Core</strong>, <strong>FastAPI</strong>, and <strong>PostgreSQL</strong>. Implemented asynchronous inter-service messaging via <strong>Confluent Kafka</strong>, JWT-secured role-based access control, and live real-time notifications with <strong>SignalR</strong> — a full microservices ecosystem built from the ground up.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BSc Information Technology</h4>
                <h5>PUCIT — Punjab University College of IT</h5>
              </div>
              <h3>2022 – 2026</h3>
            </div>
            <p>
              Final-year student at one of Pakistan's premier technology institutions. Strong academic foundation in software engineering, databases, algorithms, and security — backed by extensive hands-on project work spanning full-stack development, microservices architecture, and AI/ML throughout the degree programme.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
