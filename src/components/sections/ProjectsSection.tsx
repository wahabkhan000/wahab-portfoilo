import { motion } from "framer-motion";
import { ExternalLink, Github, Code } from "lucide-react";
import { profileData } from "@/data/profileData";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="bg-secondary/50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Innovative solutions built with passion and precision
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {profileData.projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                {/* Project Header */}
                <div className="p-6 bg-gradient-hero text-primary-foreground">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
                      <Code className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-xl font-semibold">
                      {project.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary-foreground/10 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-muted-foreground font-body leading-relaxed mb-6 flex-1">
                    {project.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="flex gap-4">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-accent-foreground font-body font-medium rounded-md hover:opacity-90 transition-all duration-300 text-sm"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Project
                      </a>
                    )}
                    {project.sourceLink && (
                      <a
                        href={project.sourceLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground font-body font-medium rounded-md hover:bg-secondary transition-all duration-300 text-sm"
                      >
                        <Github className="w-4 h-4" />
                        Source Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Future Projects Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-muted-foreground font-body italic">
            More projects coming soon. Stay tuned for updates.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
