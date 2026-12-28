import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";
import "../styles/OurWork.css";

function OurWork() {
  const [selectedProject, setSelectedProject] =
    useState(null);

  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  return (
    <section id="work" className="work-section">
      <div className="container">

        <div className="work-heading">
          <span>CRAFTSMANSHIP IN EVERY DETAIL</span>

          <h2>Our Work</h2>

          <div className="work-line"></div>

          <p>
            Explore our completed marble and granite
            projects.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div
              className="col-12 col-md-6"
              key={project.id}
            >
              <ProjectCard
                project={project}
                index={index}
                onSelect={setSelectedProject}
              />
            </div>
          ))}
        </div>

        {/* Full-size image popup */}

        <dialog
          ref={dialogRef}
          className="project-lightbox"
          aria-label="Project preview"
          onClose={() => setSelectedProject(null)}
        >
          {selectedProject && (
            <>
              <button
                className="lightbox-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close image"
              >
                <X size={26} />
              </button>

            {selectedProject.type === "video" ? (
  <video
    key={selectedProject.id}
    src={selectedProject.video}
    controls
    autoPlay
    muted
    playsInline
    className="lightbox-video"
  />
) : (
  <img
    src={selectedProject.image}
    alt={selectedProject.title}
  />
)}

              <h3>{selectedProject.title}</h3>

              <p>{selectedProject.category}</p>
            </>
          )}
        </dialog>

      </div>
    </section>
  );
}

export default OurWork;