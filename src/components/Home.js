// src/components/Home.js
import React from "react";
import portrait from "../images/abhi.jpg";
import { Link } from "react-router-dom";
export default function Home() {
  return (
    <section className="p-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center">
            <img
              src={portrait}
              alt="Profile"
              className="img-fluid rounded-circle shadow-lg mb-3"
              style={{ width: "200px", height: "200px", objectFit: "cover" }}
            />
          </div>

          {/* Intro Text */}
          <div className="col-md-8 text-center text-md-start">
            <h2 className="fw-bold display-5">Hi, I'm <span className="text-primary">Abhinath K</span></h2>
            <p className="lead mt-3">
              Electronics graduate & <strong>Full-Stack Developer</strong> passionate
              about building modern web apps and scalable APIs.
            </p>
            <p className="text-muted">🎯 Career Goal: To become a skilled software engineer.</p>

            {/* Contact Info */}
            <ul className="list-unstyled mt-4">
              <li>
                📧 Email:{" "}
                <a href="mailto:abhinathkandambeth@gmail.com" className="text-decoration-none text-primary">
                  abhinathkandambeth@gmail.com
                </a>
              </li>
              <li>📱 Phone: +91-8138982472</li>
              <li>
                🔗 LinkedIn:{" "}
                <a
                  href="https://www.linkedin.com/in/abhinath-k-2b0362378/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-decoration-none text-primary"
                >
                  linkedin.com/in/yourprofile
                </a>
              </li>
            </ul>

            {/* Buttons */}
            <div className="mt-4 d-flex flex-column flex-sm-row gap-3">
          
  <Link to="/projects" className="btn btn-primary btn-lg shadow">
    View My Work
  </Link>
  <Link to="/contact" className="btn btn-outline-dark btn-lg shadow">
    Contact Me
  </Link>

            </div>
          </div> 
        </div>
      </div>
    </section>
  );
}
