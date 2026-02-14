import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import robotLinebot from "@/assets/robot-linebot.jpg";
import robotBattlebot from "@/assets/robot-battlebot.jpg";
import robotWalker from "@/assets/robot-walker.jpg";
import robotDrone from "@/assets/robot-drone.jpg";

const robotsData: Record<string, { image: string; name: string; tagline: string; description: string; details: string; specs: { label: string; value: string }[] }> = {
  phantom: {
    image: robotLinebot,
    name: "PHANTOM",
    tagline: "AUTONOMOUS NAVIGATION",
    description: "Line-following precision bot",
    details: "Phantom is our flagship autonomous navigation robot, designed to follow complex line paths with pinpoint accuracy. Built with an array of IR sensors and a custom PID control algorithm, Phantom can navigate tight curves, intersections, and even broken lines at high speeds. It has won multiple inter-college competitions for its reliability and speed.",
    specs: [
      { label: "Weight", value: "1.2 kg" },
      { label: "Speed", value: "2.5 m/s" },
      { label: "Sensors", value: "8x IR Array" },
      { label: "Controller", value: "Arduino Mega" },
    ],
  },
  inferno: {
    image: robotBattlebot,
    name: "INFERNO",
    tagline: "COMBAT READY",
    description: "15kg battle robot champion",
    details: "Inferno is our 15kg class battle robot, engineered for maximum destruction in the arena. Featuring a hardened steel spinning drum weapon and a low-profile wedge chassis made from aircraft-grade aluminum, Inferno has dominated ROBOWAR championships for two consecutive years. Its modular design allows quick weapon swaps between matches.",
    specs: [
      { label: "Weight", value: "15 kg" },
      { label: "Weapon", value: "Spinning Drum" },
      { label: "Chassis", value: "6061 Aluminum" },
      { label: "Drive", value: "4WD Brushless" },
    ],
  },
  arachnid: {
    image: robotWalker,
    name: "ARACHNID",
    tagline: "BIO-INSPIRED DESIGN",
    description: "Quadruped walking robot",
    details: "Arachnid is a bio-inspired quadruped walking robot that mimics the locomotion of spiders. Using 12 servo motors across 4 legs, each with 3 degrees of freedom, Arachnid can traverse uneven terrain, climb small obstacles, and perform stable gaits. It serves as our research platform for bio-mimetic robotics and machine learning-based gait optimization.",
    specs: [
      { label: "Legs", value: "4 (3-DOF each)" },
      { label: "Servos", value: "12x MG996R" },
      { label: "Controller", value: "Raspberry Pi 4" },
      { label: "Framework", value: "ROS2" },
    ],
  },
  skyfire: {
    image: robotDrone,
    name: "SKYFIRE",
    tagline: "AERIAL DOMINANCE",
    description: "Autonomous drone system",
    details: "Skyfire is our autonomous quadcopter drone system, capable of GPS-guided waypoint navigation, obstacle avoidance, and aerial photography. Built on a custom carbon fiber frame with Pixhawk flight controller, Skyfire can operate in fully autonomous mode using ArduPilot firmware. It has been used for aerial mapping and search-and-rescue simulations.",
    specs: [
      { label: "Frame", value: "Carbon Fiber 450mm" },
      { label: "Flight Time", value: "22 minutes" },
      { label: "Controller", value: "Pixhawk 4" },
      { label: "Camera", value: "4K Gimbal" },
    ],
  },
};

const RobotDetail = () => {
  const { slug } = useParams();
  const robot = robotsData[slug || ""];

  if (!robot) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl text-foreground mb-4">ROBOT NOT FOUND</h1>
          <Link to="/" className="text-primary underline font-body">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/#robots"
            className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={16} /> BACK TO ROBOTS
          </Link>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="rounded-lg overflow-hidden"
            >
              <img src={robot.image} alt={robot.name} className="w-full h-full object-cover rounded-lg" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <p className="font-body text-xs tracking-hero text-primary mb-2">{robot.tagline}</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">{robot.name}</h1>
              <p className="font-body text-muted-foreground leading-relaxed mb-8">{robot.details}</p>

              <h2 className="font-display text-lg font-semibold text-foreground mb-4">SPECIFICATIONS</h2>
              <div className="grid grid-cols-2 gap-4">
                {robot.specs.map((spec) => (
                  <div key={spec.label} className="border border-border rounded-lg p-4 bg-card/50">
                    <p className="font-body text-xs text-muted-foreground mb-1">{spec.label}</p>
                    <p className="font-display text-sm font-semibold text-foreground">{spec.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default RobotDetail;
