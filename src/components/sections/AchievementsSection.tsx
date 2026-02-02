import { motion } from "framer-motion";
import { Trophy, Award, Heart, Briefcase, BookOpen } from "lucide-react";
import { profileData } from "@/data/profileData";

const getAchievementIcon = (type: string) => {
  switch (type) {
    case "academic":
      return Trophy;
    case "volunteer":
      return Heart;
    case "work":
      return Briefcase;
    case "research":
      return BookOpen;
    default:
      return Award;
  }
};

const getAchievementColor = (type: string) => {
  switch (type) {
    case "academic":
      return "bg-amber-100 text-amber-700";
    case "volunteer":
      return "bg-rose-100 text-rose-700";
    case "work":
      return "bg-blue-100 text-blue-700";
    case "research":
      return "bg-emerald-100 text-emerald-700";
    default:
      return "bg-gray-100 text-gray-700";
  }
};

export const AchievementsSection = () => {
  return (
    <section id="achievements" className="bg-background">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Achievements</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Academic excellence, research contributions, and community impact
          </p>
        </motion.div>

        {/* Achievement Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />

          <div className="space-y-8">
            {profileData.achievements.map((achievement, index) => {
              const Icon = getAchievementIcon(achievement.type);
              const colorClass = getAchievementColor(achievement.type);
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative flex flex-col md:flex-row items-start gap-4 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-accent rounded-full md:-translate-x-1/2 ring-4 ring-background" />

                  {/* Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                      isEven ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="bg-card rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <div className="flex items-start gap-4">
                        <div
                          className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}
                        >
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-primary mb-2">
                            {achievement.title}
                          </h3>
                          <p className="text-muted-foreground text-sm font-body leading-relaxed">
                            {achievement.description}
                          </p>
                          <span
                            className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium capitalize ${colorClass}`}
                          >
                            {achievement.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h3 className="font-display text-2xl font-semibold text-primary mb-8 text-center">
            Core Competencies
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {/* Analytical Skills */}
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h4 className="font-display text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-accent" />
                Analytical Skills
              </h4>
              <ul className="space-y-2">
                {profileData.skills.analytical.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted-foreground font-body flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Skills */}
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h4 className="font-display text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-accent" />
                Technical Skills
              </h4>
              <ul className="space-y-2">
                {profileData.skills.technical.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted-foreground font-body flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills */}
            <div className="bg-card rounded-lg p-6 shadow-md">
              <h4 className="font-display text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" />
                Soft Skills
              </h4>
              <ul className="space-y-2">
                {profileData.skills.soft.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-muted-foreground font-body flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
