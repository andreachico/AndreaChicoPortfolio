import { Mail, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="min-h-[calc(100svh-4rem)] flex items-center px-6 py-12">
      <div className="w-full max-w-5xl mx-auto text-center">
        <div className="max-w-3xl mx-auto rounded-2xl border border-border bg-card/70 p-8 sm:p-12 shadow-2xl shadow-black/20">
          <p className="font-mono text-sm text-primary mb-3">03 / contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Let's Connect</h2>
          <p className="text-text-body text-lg mb-8 max-w-lg mx-auto">
            I'm always open to new opportunities and interesting projects. Feel free to reach out!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <a
            href="mailto:andreachico.info@gmail.com"
            className="inline-flex w-48 items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:brightness-110 transition duration-200"
          >
            <Mail size={18} />
            Send Email
          </a>
          <a
            href="https://github.com/andreachico"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-48 items-center justify-center gap-2 border border-border px-6 py-3 rounded-lg font-medium text-heading hover:border-primary/50 hover:bg-muted transition-colors duration-200"
          >
            <Github size={18} />
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/andrea-chico-8220071b4/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-48 items-center justify-center gap-2 border border-border px-6 py-3 rounded-lg font-medium text-heading hover:border-primary/50 hover:bg-muted transition-colors duration-200"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
