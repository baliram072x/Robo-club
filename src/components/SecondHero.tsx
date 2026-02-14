import { motion } from "framer-motion";
import heroImage2 from "@/assets/hero-robot-2.jpg";

const SecondHero = () => {
  return (
    <section className="relative w-full h-[70vh] md:h-screen overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage2}
          alt="Autonomous robot navigating course"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 hero-gradient" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-end h-full pb-16 md:pb-28 px-6 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-body text-sm tracking-hero text-muted-foreground mb-4"
        >
          INNOVATION MEETS PRECISION
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mb-8 text-glow"
        >
          AUTONOMOUS MACHINES
        </motion.h2>

        <motion.a
          href="#robots"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="border-glow px-8 py-3 rounded-full font-body text-sm tracking-hero text-foreground hover:text-primary"
        >
          DISCOVER OUR PROJECTS
        </motion.a>
      </div>
    </section>
  );
};

export default SecondHero;
