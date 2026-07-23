import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Project } from "../types";
import ProjectCard from "../components/ProjectCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { ChevronDown, ArrowUp } from "lucide-react";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSiteLoading, setIsSiteLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("order", "asc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Project[];

        // Add the statically requested Car Rental project
        data.push({
          id: 'static-car-rental',
          projectName: 'Car Rental',
          description: 'A sleek, premium car rental web application. Users can seamlessly check real-time vehicle availability, browse models, and book instantly. It includes a powerful admin dashboard to control inventory, monitor active rentals, and manage fleet availability.',
          thumbnailUrl: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80',
          websiteUrl: 'https://car-rental10.netlify.app/',
          techTags: ['Live Availability', 'Admin Dashboard', 'Online Booking'],
          featured: true,
          order: 999,
        });

        // Add the statically requested Restaurant Demo project
        data.push({
          id: 'static-restaurant-demo',
          projectName: 'Luxury Restaurant',
          description: 'A modern, elegant restaurant web experience featuring a digital menu display, online reservations, and a premium visual layout. It also includes an integrated QR code system for seamless, contactless ordering directly from the table.',
          thumbnailUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
          websiteUrl: 'https://awakerestaueantdemo.netlify.app',
          techTags: ['Online Reservations', 'Menu Display', 'Premium Design'],
          featured: true,
          order: 1000,
        });

        setProjects(data);
        setLoading(false);
      },
      (error) => {
        console.error("Error fetching projects:", error);
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const allTags = Array.from(new Set(projects.flatMap(p => p.techTags)));
  const categories = ["All", ...allTags];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.techTags.includes(selectedCategory));

  return (
    <div className="min-h-screen text-white font-sans flex flex-col relative selection:bg-green-500/30 selection:text-white bg-[#030a06]">
      <AnimatePresence mode="wait">
        {isSiteLoading && (
          <Loader onComplete={() => setIsSiteLoading(false)} />
        )}
      </AnimatePresence>

      {/* Background */}
      <div className="fixed inset-0 z-[-2]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-green-900/20 via-[#030a06] to-[#010402]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-green-500/10 via-transparent to-transparent pointer-events-none"></div>
      </div>
      <div className="fixed inset-0 z-[-1] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-green-500 origin-left z-[60] shadow-[0_0_10px_rgba(74,222,128,0.5)]"
        style={{ scaleX }}
      />

      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center min-h-[90vh] px-6 text-center pt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl mx-auto space-y-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/5 backdrop-blur-md border border-green-500/20 text-green-50 text-sm font-medium tracking-wide shadow-[0_0_20px_rgba(0,255,0,0.05)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Available for new projects
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter text-white leading-[1.1]">
            Engineering digital <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40 italic font-serif font-medium pr-4">
              experiences
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed font-light">
            I craft high-performance, beautiful web applications that solve real
            business problems. Let's build something extraordinary.
          </p>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#projects"
              className="px-8 py-4 bg-green-400 text-black rounded-full font-semibold transition-all hover:scale-105 shadow-[0_0_40px_rgba(74,222,128,0.2)] hover:shadow-[0_0_60px_rgba(74,222,128,0.3)] w-full sm:w-auto hover:bg-green-300"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-transparent hover:bg-green-500/10 text-white border border-green-500/30 rounded-full font-medium transition-all w-full sm:w-auto flex items-center justify-center gap-2 group"
            >
              Get in Touch
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-12 animate-bounce text-white/30 hover:text-green-400 transition-colors"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </main>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
              Selected Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent mx-auto rounded-full mb-12"></div>
            
            {!loading && categories.length > 1 && (
              <div className="flex flex-wrap justify-center gap-3">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 border ${
                      selectedCategory === category
                        ? "bg-green-500/20 border-green-500/50 text-green-400 shadow-[0_0_20px_rgba(74,222,128,0.15)]"
                        : "bg-transparent border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-80 rounded-2xl bg-white/5 animate-pulse border border-white/10 backdrop-blur-md"
                ></div>
              ))}
            </div>
          ) : filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProjectCard project={project} index={idx} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-24 bg-[#051109]/40 backdrop-blur-md rounded-3xl border border-green-500/10 max-w-2xl mx-auto shadow-[0_0_30px_rgba(0,255,0,0.02)]">
              <p className="text-white/80 text-lg">
                No projects to display yet.
              </p>
              <p className="text-sm text-green-500/50 mt-2">
                Projects added in the admin panel will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About & Contact Section */}
      <section id="contact" className="py-32 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto bg-[#051109]/60 backdrop-blur-2xl border border-green-500/10 rounded-3xl p-10 md:p-20 text-center relative z-10 shadow-[0_0_50px_rgba(0,255,0,0.05)] hover:border-green-500/20 hover:bg-[#07160c]/80 transition-all duration-700">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6 tracking-tight">
            Ready to collaborate?
          </h2>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl mx-auto font-light leading-relaxed">
            I'm currently available for freelance work. If you have a project
            that needs some creative coding, I'd love to hear about it.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6 items-center">
            <a
              href="mailto:amerkhatib104@gmail.com"
              className="px-10 py-5 bg-green-400 text-black font-semibold rounded-full hover:scale-105 hover:bg-green-300 transition-all shadow-[0_0_30px_rgba(74,222,128,0.2)] w-full sm:w-auto"
            >
              Send me an Email
            </a>
            <a
              href="tel:+96181471523"
              className="px-10 py-5 bg-transparent text-white font-medium border border-green-500/30 rounded-full hover:bg-green-500/10 transition-all w-full sm:w-auto"
            >
              Call Me
            </a>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[60] p-4 rounded-full bg-[#051109]/80 backdrop-blur-md border border-green-500/30 text-green-400 hover:bg-green-500/20 hover:text-green-300 transition-all shadow-[0_0_20px_rgba(0,255,0,0.1)] group cursor-pointer"
            aria-label="Back to top"
          >
            <ArrowUp className="w-6 h-6 transition-transform group-hover:-translate-y-1" />
          </motion.button>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
