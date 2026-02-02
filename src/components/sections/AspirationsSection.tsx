import { motion } from "framer-motion";
import { Target, Lightbulb, Rocket, GraduationCap } from "lucide-react";
import { profileData } from "@/data/profileData";

const aspirationCards = [
  {
    icon: GraduationCap,
    title: "Academic Goals",
    content: profileData.aspirations.longTerm,
  },
  {
    icon: Lightbulb,
    title: "Research Vision",
    content: profileData.aspirations.researchGoals,
  },
];

export const AspirationsSection = () => {
  return (
    <section id="aspirations" className="bg-secondary/50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-title">Aspirations</h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            My vision for the future and the path I aim to pursue
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {aspirationCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <card.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-display text-xl font-semibold text-primary">
                  {card.title}
                </h3>
              </div>
              <p className="text-foreground/80 leading-relaxed font-body">
                {card.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Research Focus - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-gradient-hero rounded-lg p-8 md:p-12 text-primary-foreground"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 bg-primary-foreground/10 rounded-lg flex items-center justify-center">
              <Rocket className="w-7 h-7" />
            </div>
            <h3 className="font-display text-2xl font-semibold">
              Research Focus
            </h3>
          </div>
          <p className="text-primary-foreground/90 leading-relaxed font-body text-lg mb-8">
            {profileData.researchInterests}
          </p>

          {/* Interest Tags */}
          <div className="flex flex-wrap gap-3">
            {profileData.aspirations.interests.map((interest, index) => (
              <motion.span
                key={interest}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-primary-foreground/10 rounded-full text-sm font-medium"
              >
                {interest}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Timeline Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <h3 className="font-display text-xl font-semibold text-primary mb-8 text-center">
            The Journey Ahead
          </h3>
          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2 hidden md:block" />
            <div className="space-y-8 md:space-y-0 md:grid md:grid-cols-3 md:gap-8">
              {[
                { step: "1", title: "Current", desc: "Building strong foundations in CS & AI" },
                { step: "2", title: "Near Future", desc: "Pursuing higher education at prestigious institutions" },
                { step: "3", title: "Vision", desc: "Contributing to sustainable computing research" },
              ].map((item, index) => (
                <div key={item.step} className="relative">
                  <div className="hidden md:flex absolute left-1/2 -top-4 w-8 h-8 bg-accent text-accent-foreground rounded-full items-center justify-center font-bold text-sm -translate-x-1/2">
                    {item.step}
                  </div>
                  <div className="bg-card rounded-lg p-6 shadow-md md:mt-8">
                    <div className="flex items-center gap-3 mb-2 md:hidden">
                      <span className="w-8 h-8 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold text-sm">
                        {item.step}
                      </span>
                      <h4 className="font-display text-lg font-semibold text-primary">
                        {item.title}
                      </h4>
                    </div>
                    <h4 className="font-display text-lg font-semibold text-primary mb-2 hidden md:block text-center">
                      {item.title}
                    </h4>
                    <p className="text-muted-foreground text-sm font-body md:text-center">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
