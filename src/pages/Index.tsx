import { useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    const sections = document.querySelectorAll("main > section:not(:first-child)");
    let lastScrollY = window.scrollY;
    let scrollingDown = true;
    const updateScrollDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY !== lastScrollY) {
        scrollingDown = currentScrollY > lastScrollY;
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", updateScrollDirection, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target;
          if (entry.isIntersecting) {
            section.classList.remove("section-hidden-above", "section-hidden-below");
            section.classList.add("section-visible");
          } else {
            section.classList.remove("section-visible");
            section.classList.toggle("section-hidden-above", scrollingDown);
            section.classList.toggle("section-hidden-below", !scrollingDown);
          }
        });
      },
      { threshold: 0.15 },
    );

    sections.forEach((section) => {
      section.classList.add("section-reveal");
      section.classList.add("section-hidden-below");
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollDirection);
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
