import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import robotLinebot from "@/assets/robot-linebot.jpg";
import robotBattlebot from "@/assets/robot-battlebot.jpg";
import robotWalker from "@/assets/robot-walker.jpg";
import robotDrone from "@/assets/robot-drone.jpg";

const robots = [
  { image: robotLinebot, name: "PHANTOM", slug: "phantom", tagline: "AUTONOMOUS NAVIGATION", description: "Line-following precision bot" },
  { image: robotBattlebot, name: "INFERNO", slug: "inferno", tagline: "COMBAT READY", description: "15kg battle robot champion" },
  { image: robotWalker, name: "ARACHNID", slug: "arachnid", tagline: "BIO-INSPIRED DESIGN", description: "Quadruped walking robot" },
  { image: robotDrone, name: "SKYFIRE", slug: "skyfire", tagline: "AERIAL DOMINANCE", description: "Autonomous drone system" },
];

const RobotsSection = () => {
  return (
    <section id="robots" className="bg-background py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-12 md:mb-16"
        >
          OUR ROBOTS
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {robots.map((robot, i) => (
            <motion.div
              key={robot.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-lg bg-card card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={robot.image}
                  alt={robot.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                <p className="font-body text-xs tracking-hero text-primary mb-1">{robot.tagline}</p>
                <h3 className="font-display text-xl md:text-2xl font-bold text-foreground mb-1">{robot.name}</h3>
                <p className="font-body text-sm text-muted-foreground">{robot.description}</p>
                <Link
                  to={`/robot/${robot.slug}`}
                  className="inline-block mt-3 font-body text-xs tracking-hero text-muted-foreground underline underline-offset-4 group-hover:text-primary transition-colors"
                >
                  LEARN MORE
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RobotsSection;
