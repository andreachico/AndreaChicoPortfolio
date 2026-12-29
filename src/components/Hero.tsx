import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import profPhoto from "@/assets/prof_photo.jpg";

const Hero = () => {
  return (
    <section className="min-h-[calc(100svh-4rem)] flex items-center px-6 py-12">
      <div className="w-full max-w-5xl mx-auto">
        <div className="animate-fade-in flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-12">
          <div className="flex-1">
            <p className="text-primary font-mono text-sm font-medium mb-3">
              <span className="text-text-muted">~/</span> Web Developer
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Andrea Chico
            </h1>
            <p className="text-text-body text-lg sm:text-xl max-w-2xl leading-relaxed mb-4">
              I design and build full-stack web applications end to end, with a strong focus on polished, user-friendly frontends. I care about clean code, thoughtful UX, and scalable architecture — turning complex ideas into fast, delightful digital experiences, from real estate platforms to e-commerce storefronts.
            </p>
            <div className="flex items-center gap-2 text-text-muted text-sm mb-8 font-mono">
              <MapPin size={14} className="text-primary" />
              <span>Berlin, Germany</span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://github.com/andreachico"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-heading transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github size={22} />
              </a>
              <a
                href="https://www.linkedin.com/in/andrea-chico-8220071b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-heading transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={22} />
              </a>
              <a
                href="mailto:andreachico.info@gmail.com"
                className="text-text-muted hover:text-heading transition-colors duration-200"
                aria-label="Email"
              >
                <Mail size={22} />
              </a>
            </div>
          </div>

          <div className="relative mt-12 flex-shrink-0 self-center md:mt-0 md:self-auto">
            <div className="rounded-3xl border border-border bg-card/80 p-3 shadow-2xl shadow-black/30">
              <div className="w-48 h-48 md:w-72 md:h-72 rounded-2xl overflow-hidden">
                <img
                  src={profPhoto}
                  alt="Andrea Chico"
                  className="w-full h-full object-cover object-[center_20%]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
