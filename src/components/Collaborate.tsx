// import { motion } from "framer-motion";
// import { ArrowLeft } from "lucide-react";
// import { Link } from "react-router-dom" ;

// const Collaborate = ({ title, category }: { title: string, category: string }) => {
//   // Yahan aap apne projects ki details aur photos badal sakte hain
//   const projects = [
//     { id: 1, title: "Project Alpha", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" },
//     { id: 2, title: "Project Beta", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e" },
//     { id: 3, title: "Project Gamma", img: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a" },
//     { id: 4, title: "Project Delta", img: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
//     { id: 5, title: "Project Epsilon", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3" },
//     { id: 6, title: "Project Zeta", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d" },
//   ];

//   return (
//     <div className="min-h-screen bg-background text-foreground pt-24 pb-16 px-6">
//       <div className="max-w-6xl mx-auto">
        
//         {/* Navigation */}
//         <Link to="/" className="flex items-center text-muted-foreground hover:text-primary mb-8 group transition-colors">
//           <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
//           Back to Home
//         </Link>

//         {/* Hero Section */}
//         <header className="mb-16">
//           <motion.span 
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//             className="text-primary font-mono tracking-widest text-sm"
//           >
//             {category}
//           </motion.span>
//           <motion.h1 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             className="text-5xl md:text-7xl font-display font-bold mt-2"
//           >
//             {title}
//           </motion.h1>
//         </header>

//         {/* 3x2 Grid Section (The 6 Boxes) */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {projects.map((project, index) => (
//             <motion.div
//               key={project.id}
//               initial={{ opacity: 0, scale: 0.9 }}
//               whileInView={{ opacity: 1, scale: 1 }}
//               transition={{ delay: index * 0.1 }}
//               viewport={{ once: true }}
//               className="group relative bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all"
//             >
//               {/* Image Box */}
//               <div className="aspect-video overflow-hidden">
//                 <img 
//                   src={project.img} 
//                   alt={project.title}
//                   className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                 />
//               </div>
              
//               {/* Content Box */}
//               <div className="p-5">
//                 <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
//                   {project.title}
//                 </h3>
//                 <p className="text-sm text-muted-foreground leading-relaxed">
//                   Brief details about this specific robotics project. Click to see documentation.
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Collaborate;


import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom" ;

type CollaborateProps = { title?: string; category?: string };

const Collaborate = ({ title = "Collaborate with Us", category = "Collaborate" }: CollaborateProps) => {
  // Yahan aap apne projects ki details aur photos badal sakte hain
  const projects = [
    { id: 1, title: "Project Alpha", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" },
    { id: 2, title: "Project Beta", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e" },
    { id: 3, title: "Project Gamma", img: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a" },
    { id: 4, title: "Project Delta", img: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
    { id: 5, title: "Project Epsilon", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3" },
    { id: 6, title: "Project Zeta", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pt-24 pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Navigation */}
        <Link to="/" className="flex items-center text-muted-foreground hover:text-primary mb-8 group transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        {/* Hero Section */}
        <header className="mb-16">
          <motion.span 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-primary font-mono tracking-widest text-sm"
          >
            {category}
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold mt-2"
          >
            {title}
          </motion.h1>
        </header>

        {/* 3x2 Grid Section (The 6 Boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-card rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all"
            >
              {/* Image Box */}
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Content Box */}
              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Brief details about this specific robotics project. Click to see documentation.
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Collaborate;