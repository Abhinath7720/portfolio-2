// src/components/Projects.js
import React from "react";

const projects = [
  {
    title: "Redux E-Commerce App",
    desc: "A full-stack online store with authentication and product management.",
    tools: "REDUX,  VS CODE",
    github: "https://github.com/Abhinath7720/redux",
  },
  {
    title: "react E-commerce app",
    desc: "A full-stack online store with authentication and product management.",
    tools: "React, VS CODE",
    github: "https://github.com/Abhinath7720/react-ecomerce",
    demo: "#",
  },
  {
    title: "MongoDB",
    desc: "A modular Node.js backend setup using MongoDB, with organized folders for config, controllers, middleware, models, routes, and services.",
    tools: "node.js, express, database, VS CODE",
    github: "https://github.com/Abhinath7720/mongodb",
    demo: "#",
  }
];

export default function Projects() {
  return (
    <section id="projects" className="p-5">
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-xl shadow-md p-4">
            <h3 className="text-xl font-semibold mt-4">{p.title}</h3>
            <p>{p.desc}</p>
            <p className="text-sm mt-2">Tools: {p.tools}</p>
            <div className="mt-3 flex space-x-4">
              <a href={p.github} className="text-blue-500">GitHub</a>
              <a href={p.demo} className="text-blue-500">Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
