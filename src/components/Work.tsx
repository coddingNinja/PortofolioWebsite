import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useEffect } from "react";

gsap.registerPlugin(useGSAP);

const Work = () => {

  useEffect(() => {
    const handleResize = () => {
      ScrollTrigger.getById("work")?.refresh();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useGSAP(() => {
    // Add slight delay to ensure DOM is fully rendered
    const timeoutId = setTimeout(() => {
      let translateX: number = 0;

      function setTranslateX() {
        const boxes = Array.from(document.getElementsByClassName("work-box")) as HTMLElement[];
        if (boxes.length === 0) return;

        const workFlex = document.querySelector(".work-flex") as HTMLElement;
        if (!workFlex) return;

        let boxesWidth = 0;
        boxes.forEach((box) => {
          boxesWidth += box.offsetWidth;
        });

        const computedStyle = window.getComputedStyle(workFlex);
        const paddingRight = parseFloat(computedStyle.paddingRight || "0");
        
        const actualWidth = boxesWidth + paddingRight;
        const viewportWidth = workFlex.clientWidth;
        
        translateX = actualWidth - viewportWidth;
        if (translateX < 0) translateX = 0;
      }

      setTranslateX();

      if (translateX > 0) {
        let timeline = gsap.timeline({
          scrollTrigger: {
            trigger: ".work-section",
            start: "top top",
            end: `+=${translateX}`,
            scrub: true,
            pin: true,
            id: "work",
          },
        });

        timeline.to(".work-flex", {
          x: -translateX,
          ease: "none",
        });
      }
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {[
            {
              num: "01",
              title: "TutorHub",
              category: "Microservices Platform",
              tools: ".NET Core, FastAPI, PostgreSQL, Kafka, SignalR",
              description: "A comprehensive tutor-student management system built with microservices architecture. Designed API orchestration across multiple services using Confluent Kafka for asynchronous messaging, implemented role-based access control, and integrated real-time features for seamless tutor-student interactions."
            },
            {
              num: "02",
              title: "E-Commerce Platform",
              category: "Full-Stack Web Application",
              tools: ".NET Core, MySQL, SignalR, Bootstrap, ASP.NET Identity",
              description: "Complete full-stack e-commerce solution featuring separate User and Admin panels with secure cookie/session management. Implemented real-time notifications for add-to-cart alerts, low-stock warnings, and order tracking using SignalR, plus integrated secure payment processing with responsive UI."
            },
            {
              num: "03",
              title: "E-Commerce Backend API",
              category: "REST API Service",
              tools: "FastAPI, PostgreSQL, JWT, SQLAlchemy, Pydantic",
              description: "High-performance REST API backend built with FastAPI featuring JWT-based authentication and role-based authorization. Designed scalable relational database schema with SQLAlchemy ORM and comprehensive API documentation for seamless third-party integration."
            },
            {
              num: "04",
              title: "AI Resume Screener",
              category: "AI/ML Application",
              tools: ".NET Backend, Python ML, React, Machine Learning",
              description: "Intelligent recruitment automation system with microservices architecture. Enables bulk resume uploads with AI-powered candidate ranking based on skills analysis, experience evaluation, and retention prediction. Features a responsive React dashboard for real-time job pipeline and candidate management."
            },
            {
              num: "05",
              title: "HAR System",
              category: "Deep Learning Model",
              tools: "Python, TensorFlow, LSTM, RNN, GRU, NumPy, Pandas",
              description: "Human Activity Recognition system using accelerometer time-series data from WISDM dataset. Implemented sliding-window preprocessing for sensor streams and trained/compared SimpleRNN, LSTM, and GRU models, demonstrating superior performance of sequential deep learning models over traditional neural networks."
            },
            {
              num: "06",
              title: "Portfolio Website",
              category: "Interactive 3D Design",
              tools: "React, TypeScript, Vite, Three.js, GSAP, Framer Motion",
              description: "Modern, high-performance portfolio showcasing interactive 3D elements with Three.js physics engine, smooth scroll animations via GSAP, and advanced TypeScript development. Optimized with Vite for production performance and demonstrates full-stack frontend mastery with cutting-edge web technologies."
            }
          ].map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.num}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <p className="work-description">{project.description}</p>
                <h4>Tech Stack</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image="/images/placeholder.webp" alt={project.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
