import { motion } from "framer-motion";
import { Maximize2, Play } from "lucide-react";

function ProjectCard({ project, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
      }}
      viewport={{ once: true }}
    >
      <button
        type="button"
        className="project-card"
        onClick={() => onSelect(project)}
        aria-label={`View ${project.title}`}
      >
        
        {project.type === "video" ? (
  <div className="video-preview">
    <div className="video-preview-icon">
      <Play size={30} fill="currentColor" />
    </div>

    <h4>Watch Project Video</h4>
    <p>Click to play</p>
  </div>
) : (
  <img
    src={project.image}
    alt={project.title}
    loading="lazy"
  />
)}

        <div className="project-overlay">
          <div className="project-info">
            <span>{project.category}</span>
            <h3>{project.title}</h3>
          </div>

          <div className="project-icon">
            {project.type === "video" ? (
              <Play size={20} />
            ) : (
              <Maximize2 size={20} />
            )}
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export default ProjectCard;