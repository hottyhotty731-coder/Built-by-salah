import { useEffect, useState } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../lib/firebase";
import { Project } from "../types";
import ProjectCard from "../components/ProjectCard";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="min-h-screen text-white font-sans flex flex-col relative selection:bg-white/30 selection:text-black">
      {/* Background Image & Overlay */}
      <div className="fixed inset-0 z-[-2]">
        <img
          src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=3864&auto=format&fit=crop"
          alt="Background"
          className="w-full h-full object-cover object-center grayscale"
        />
      </div>
      <div className="fixed inset-0 z-[-1] bg-black/80 backdrop-blur-[2px]"></div>

      <Navbar />

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center min-h-[80vh] px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.05]">
            Engineering digital <br className="hidden md:block" />
            <span className="text-white italic opacity-90 drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
              experiences
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            I craft high-performance, beautiful web applications that solve real
            business problems. Let's build something extraordinary.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-8 py-4 bg-white hover:bg-white/80 text-black rounded-full font-medium transition-all shadow-lg shadow-white/25 hover:shadow-white/40 w-full sm:w-auto"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/10 backdrop-blur-md rounded-full font-medium transition-all w-full sm:w-auto"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 animate-bounce text-white/50"
        >
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </main>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Selected Projects
            </h2>
            <div className="w-16 h-1 bg-white mx-auto rounded-full"></div>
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
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 max-w-2xl mx-auto">
              <p className="text-white/80 text-lg">
                No projects to display yet.
              </p>
              <p className="text-sm text-white/50 mt-2">
                Projects added in the admin panel will appear here.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* About & Contact Section */}
      <section id="contact" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-4xl mx-auto bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-16 text-center relative z-10 shadow-2xl hover:border-white/20 hover:bg-black/50 transition-all duration-700">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to collaborate?
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
            I'm currently available for freelance work. If you have a project
            that needs some creative coding, I'd love to hear about it.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:hottyhotty731@gmail.com"
              className="px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-white/80 transition-colors"
            >
              Send me an Email
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
