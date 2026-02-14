import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react"; // Agar lucide-react installed hai
import { Link } from "react-router-dom";

const Compete = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Back Button */}
        <Link 
          to="/" 
          className="flex items-center text-muted-foreground hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            PROJECT: <span className="text-primary">BUILD</span> {/* Yahan Topic change karein */}
          </h1>
          
          <div className="aspect-video w-full rounded-2xl overflow-hidden mb-10 bg-muted">
             {/* Yahan apni image ya video dal sakte hain */}
             <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                [ Topic Related Image/Video Area ]
             </div>
          </div>
        </motion.div>

        {/* Content Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="prose prose-invert max-w-none"
        >
          <h2 className="text-2xl font-semibold mb-4 text-primary">Overview</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Yahan aap apna main description likh sakte hain. Jaise ki aapka club robotics mein kya build karta hai, 
            kaunse tools use hote hain, aur beginners kaise start kar sakte hain.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-xl font-bold mb-3">Key Highlights</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Feature point number one</li>
                <li>Feature point number two</li>
                <li>Feature point number three</li>
              </ul>
            </div>
            
            <div className="p-6 rounded-xl border border-border bg-card">
              <h3 className="text-xl font-bold mb-3">How to Join?</h3>
              <p className="text-muted-foreground">
                Step-by-step guide ya requirements yahan likhein taaki log aapke club se jud sakein.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <footer className="py-12 border-t border-border text-center">
          <p className="mb-4">Ready to be part of the future?</p>
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity">
            Contact Us
          </button>
        </footer>
      </div>
    </div>
  );
};



export default Compete;
