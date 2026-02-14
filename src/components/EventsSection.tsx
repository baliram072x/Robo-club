import { motion } from "framer-motion";
import { Calendar, MapPin, Trophy } from "lucide-react";

const events = [
  { title: "ROBOWAR 2026", date: "March 15, 2026", location: "Main Arena", icon: Trophy, desc: "Annual inter-college robot combat championship" },
  { title: "WORKSHOP: IoT BOTS", date: "April 2, 2026", location: "Lab 204", icon: Calendar, desc: "Beginner-friendly IoT robotics workshop" },
  { title: "TECHFEST QUALIFIER", date: "April 20, 2026", location: "Auditorium", icon: MapPin, desc: "Qualifying round for national robotics fest" },
];

const EventsSection = () => {
  return (
    <section id="events" className="bg-secondary py-16 md:py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-12 md:mb-16"
        >
          UPCOMING EVENTS
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border border-border rounded-lg p-6 md:p-8 card-hover bg-card/50 backdrop-blur-sm"
            >
              <event.icon className="text-primary mb-4" size={28} />
              <h3 className="font-display text-base md:text-lg font-semibold text-foreground mb-2">{event.title}</h3>
              <p className="font-body text-sm text-muted-foreground mb-1">{event.date}</p>
              <p className="font-body text-xs tracking-wider text-primary mb-3">{event.location}</p>
              <p className="font-body text-sm text-muted-foreground">{event.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
