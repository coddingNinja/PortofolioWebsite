import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        {/* Section label */}
        <div className="contact-header">
          <p className="contact-label">Get in touch</p>
          <div className="contact-header-line"></div>
        </div>

        <h3>
          Let's work <br />
          <span>together</span>
        </h3>

        <div className="contact-flex">
          {/* Column 1 — Contact details */}
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:yasinabdullah5655@gmail.com" data-cursor="disable">
                yasinabdullah5655@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+923226623029" data-cursor="disable">
                +92 322 6623029
              </a>
            </p>
            <h4>Location</h4>
            <p>Lahore, Pakistan</p>
          </div>

          {/* Column 2 — Social links */}
          <div className="contact-box">
            <h4>Connect</h4>
            <a
              href="https://github.com/Abdullah-Yasin215"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://linkedin.com/in/abdullah-yasin-20b94b350"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:yasinabdullah5655@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Send Email <MdArrowOutward />
            </a>
          </div>

          {/* Column 3 — CTA card */}
          <div className="contact-box">
            <h2>
              Open to full-time roles, <br />
              freelance projects &amp; <span>collaborations</span>
            </h2>
            <h5>
              <MdCopyright /> 2026 Abdullah Yasin
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
