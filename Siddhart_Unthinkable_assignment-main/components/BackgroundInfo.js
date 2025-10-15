"use client";
import { motion } from "framer-motion";
import {
  Hotel,
  Map,
  Plane,
  Globe,
  ShieldCheck,
  Award,
  Star,
  ChevronRight,
} from "lucide-react";

// Data moved outside the component for better readability
const features = [
  {
    icon: <Hotel size={32} className="text-amber-500" />,
    title: "Luxury Accommodations",
    desc: "Handpicked five-star hotels and exclusive private villas for an unforgettable stay.",
  },
  {
    icon: <Map size={32} className="text-amber-500" />,
    title: "Tailored Itineraries",
    desc: "Personalized travel plans that match your pace, interests, and budget.",
  },
  {
    icon: <Plane size={32} className="text-amber-500" />,
    title: "24/7 Concierge Service",
    desc: "Dedicated support for flights, transfers, reservations, and emergency assistance.",
  },
];

const howItWorksSteps = [
  {
    step: "1",
    title: "Inquire & Personalize",
    desc: "Tell us about your dream trip, and our experts will suggest tailor-made options.",
  },
  {
    step: "2",
    title: "Review & Confirm",
    desc: "Finalize your itinerary, accommodation, and travel dates with simple online confirmation.",
  },
  {
    step: "3",
    title: "Embark on Adventure",
    desc: "Receive your travel documents and start making unforgettable memories from day one.",
  },
];

const whyChooseUsPoints = [
  {
    icon: <Globe size={24} />,
    title: "Exclusive Destinations",
    desc: "Access to hidden gems and world-class resorts not available on public booking sites.",
  },
  {
    icon: <Award size={24} />,
    title: "Best Price Guarantee",
    desc: "We match or beat any comparable travel package, ensuring maximum value for your spend.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Travel Safety & Insurance",
    desc: "Comprehensive coverage and peace of mind with our top-tier travel insurance partners.",
  },
  {
    icon: <Star size={24} />,
    title: "5-Star Customer Rated",
    desc: "Join our community of happy travelers who rate us for exceptional service and support.",
  },
];

// Animation variants for cleaner JSX
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function BackgroundInfo() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Hero Section */}
      <div
        className="relative h-[90vh] flex flex-col items-center justify-center text-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506905996024-34509426f343?auto=format&fit=crop&w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="relative z-10 px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white text-shadow mb-4">
            Voyage Elite
          </h1>
          <p className="text-lg md:text-xl text-slate-200 max-w-3xl mx-auto leading-relaxed mb-8 text-shadow-sm">
            Curated travel experiences and luxurious stays in the world's most
            breathtaking destinations.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0px 10px 30px rgba(0,0,0,0.2)" }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-green-500 to-amber-500 text-white font-semibold text-lg rounded-full shadow-lg transition-transform duration-300 ease-out"
          >
            Explore Dream Destinations
          </motion.button>
        </motion.div>
      </div>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-16 text-slate-900"
        >
          Your Journey, Perfected
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-md border border-slate-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-5">
                {item.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3 text-slate-900">{item.title}</h3>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-24">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-slate-900">
            Booking Your Trip in 3 Simple Steps
          </h2>
          <div className="relative space-y-12">
            {/* Connecting Line */}
            <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-slate-200" />
            
            {howItWorksSteps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="flex items-start space-x-6 relative"
              >
                <div className="z-10 flex-shrink-0 w-12 h-12 bg-gradient-to-br from-amber-400 to-green-500 text-white rounded-full flex items-center justify-center font-bold shadow-md text-xl">
                  {s.step}
                </div>
                <div>
                  <h4 className="text-2xl font-semibold mb-2 text-slate-800">{s.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section
        className="bg-cover bg-center py-24 px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-green-900/80"></div>
        <div className="relative max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-center mb-12 text-white text-shadow"
          >
            The Voyage Elite Difference
          </motion.h2>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {whyChooseUsPoints.map((item, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-amber-300">{item.icon}</div>
                  <h4 className="text-xl font-semibold text-white">{item.title}</h4>
                </div>
                <p className="mt-3 text-slate-200 leading-relaxed pl-10">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 text-center bg-slate-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto px-6"
        >
          <h2 className="text-4xl font-bold mb-4 text-slate-900">
            Ready for Your Next Great Escape?
          </h2>
          <p className="text-slate-600 mb-8 text-lg">
            Don't just travel, experience. Start planning your personalized,
            luxury journey with Voyage Elite today.
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-amber-500 text-white font-semibold text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ease-out"
          >
            Book Your Consultation
            <ChevronRight className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </section>
    </div>
  );
}