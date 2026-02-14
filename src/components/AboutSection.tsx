// import { motion } from "framer-motion";
// import cardBuild from "@/assets/card-build.jpg";
// import cardTeam from "@/assets/card-team.jpg";
// import cardCompete from "@/assets/card-compete.jpg";

// const cards = [
//   { image: cardBuild, title: "WE BUILD", subtitle: "LEARN MORE", description: "Hands-on engineering with cutting-edge robotics technology." },
//   { image: cardTeam, title: "WE COLLABORATE", subtitle: "LEARN MORE", description: "A passionate team of innovators and creators." },
//   { image: cardCompete, title: "WE COMPETE", subtitle: "LEARN MORE", description: "National and international robotics competitions." },
// ];

// import { Link } from "react-router-dom";

// <Link to="/build">Learn More</Link>


// const AboutSection = () => {
//   return (
//     <section id="about" className="bg-background py-16 md:py-24 px-6">
//       <div className="max-w-7xl mx-auto">
//         <motion.h2
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.6 }}
//           className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-12 md:mb-16"
//         >
//           THE CLUB
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
//           {cards.map((card, i) => (
//             <motion.div
//               key={card.title}
//               initial={{ opacity: 0, y: 30 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6, delay: i * 0.15 }}
//               className="group card-hover cursor-pointer"
//             >
//               <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
//                 <img
//                   src={card.image}
//                   alt={card.title}
//                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
//                   loading="lazy"
//                 />
//               </div>
//               <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mt-5 mb-1">
//                 {card.title}
//               </h3>
//               <p className="font-body text-sm text-muted-foreground mb-2">{card.description}</p>
//               <span className="font-body text-xs tracking-hero text-muted-foreground underline underline-offset-4 group-hover:text-primary transition-colors">
//                 {card.subtitle}
//               </span>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;


import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // Link yahan import hona chahiye
import cardBuild from "@/assets/Bot1.jpeg";
import cardTeam from "@/assets/card-team.jpeg";
import cardCompete from "@/assets/Bot3.jpeg";

const cards = [
  { 
    image: cardBuild, 
    title: "WE BUILD", 
    subtitle: "LEARN MORE", 
    description: "Hands-on engineering with cutting-edge robotics technology.",
    path: "/build" // Path add kiya
  },
  { 
    image: cardTeam, 
    title: "WE COLLABORATE", 
    subtitle: "LEARN MORE", 
    description: "A passionate team of innovators and creators.",
    path: "/collaborate" // Path add kiya
  },
  { 
    image: cardCompete, 
    title: "WE COMPETE", 
    subtitle: "LEARN MORE", 
    description: "National and international robotics competitions.",
    path: "/compete" // Path add kiya
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="bg-background py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-12 md:mb-16"
        >
          THE CLUB
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group card-hover cursor-pointer"
            >
              {/* Pura card click-able banane ke liye aap Link ko yahan bhi wrap kar sakte hain */}
              <Link to={card.path}>
                <div className="relative overflow-hidden rounded-lg aspect-[4/3]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <h3 className="font-display text-lg md:text-xl font-semibold text-foreground mt-5 mb-1">
                  {card.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground mb-2">{card.description}</p>
                
                {/* Span ko Link mein convert kiya */}
                <span className="font-body text-xs tracking-hero text-muted-foreground underline underline-offset-4 group-hover:text-primary transition-colors">
                  {card.subtitle}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;