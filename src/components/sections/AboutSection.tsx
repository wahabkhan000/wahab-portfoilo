import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Code, Brain, ChefHat } from "lucide-react";
import { profileData } from "@/data/profileData";
import profilePhoto from "@/assets/profile-photo.png";

const skills = [
  { icon: Brain, label: "Research & AI" },
  { icon: Code, label: "Programming" },
  { icon: BookOpen, label: "Analytical Skills" },
  { icon: GraduationCap, label: "Academic Excellence" },
];

const hobbyIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  ChefHat,
  Code,
  BookOpen,
};

export const AboutSection = () => {
  return (
    <section id="about" className="bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A glimpse into my academic journey and research aspirations
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Profile Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              <div className="w-64 h-80 rounded-lg overflow-hidden shadow-xl">
                <img
                  src={profilePhoto}
                  alt="Abdul Wahab Akbar"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-accent/10 rounded-lg -z-10" />
              <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary/10 rounded-lg -z-10" />
            </div>
          </motion.div>

          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-foreground leading-relaxed font-body mb-6">
                {profileData.bio}
              </p>

              {/* Skills Icons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center p-4 bg-secondary rounded-lg"
                  >
                    <skill.icon className="w-8 h-8 text-accent mb-2" />
                    <span className="text-sm font-medium text-foreground text-center">
                      {skill.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Summary */}
            <div className="mt-10">
              <h3 className="font-display text-xl font-semibold text-primary mb-4">
                Educational Background
              </h3>
              <div className="space-y-4">
                {profileData.education.map((edu, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="border-l-2 border-accent pl-4"
                  >
                    <h4 className="font-body font-semibold text-foreground">
                      {edu.degree}
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {edu.institution} • {edu.period}
                    </p>
                    <p className="text-sm text-accent font-medium">
                      {edu.marks} • {edu.position}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Hobbies */}
            <div className="mt-8">
              <h3 className="font-display text-xl font-semibold text-primary mb-4">
                Hobbies & Interests
              </h3>
              <div className="flex flex-wrap gap-4">
                {profileData.hobbies.map((hobby, index) => {
                  const IconComponent = hobbyIcons[hobby.icon];
                  return (
                    <motion.div
                      key={hobby.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-3 px-5 py-3 bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow"
                    >
                      {IconComponent && (
                        <IconComponent className="w-5 h-5 text-accent" />
                      )}
                      <span className="text-sm font-medium text-foreground">
                        {hobby.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-8">
              <h3 className="font-display text-xl font-semibold text-primary mb-4">
                Languages
              </h3>
              <div className="flex flex-wrap gap-3">
                {profileData.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-foreground"
                  >
                    {lang.name} - {lang.level}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
