import { ExternalLink, Github } from "lucide-react";

interface Project {
  name: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
}

const projects: Project[] = [
  {
    name: "CasaFind PH",
    description:
      "A smarter way to find and list homes in the Philippines. Real estate platform built with modern frontend stack.",
    tags: ["TypeScript", "React 18", "Vite", "Tailwind CSS", "Python"],
    github: "https://github.com/andreachico/CasaFindPH",
  },
  {
    name: "CasaFind CMS",
    description:
      "Content management system for CasaFind PH, enabling property listing management and administration.",
    tags: ["TypeScript", "React", "Tailwind CSS"],
    github: "https://github.com/andreachico/CasaFindCMS",
  },
  {
    name: "The Candle Studio Storefront",
    description:
      "A headless storefront for a boutique soy-candle brand, with products, images, and pricing pulled live from the Shopify Storefront API and a client-side basket on top.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify", "GraphQL"],
    github: "https://github.com/andreachico/the-candle-studio-storefront",
  },
  {
    name: "Expense Tracker",
    description:
      "A full-stack personal finance tracker: a RESTful Go + PostgreSQL API paired with a Next.js dashboard, all runnable in Docker. Tracks expenses, income, savings, investments, debts, and a monthly budget behind cookie-based authentication.",
    tags: ["Go", "PostgreSQL", "Next.js", "TypeScript", "Docker"],
    github: "https://github.com/andreachico/go-expense-tracker",
  },
  {
    name: "StockPilot",
    description:
      "An internal inventory tool for The Candle Studio's Shopify store. A back-office app to watch stock levels, restock after deliveries, set low-stock alerts, and see a running history of every change — syncing with Shopify via the GraphQL Admin API and webhooks.",
    tags: ["React Router 7", "TypeScript", "Shopify", "GraphQL", "Prisma"],
    github: "https://github.com/andreachico/stockpilot",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-[calc(100svh-4rem)] scroll-mt-16 flex items-center border-y border-border/60 bg-card/60 px-6 py-16"
    >
      <div className="w-full max-w-5xl mx-auto">
        <div className="flex items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-sm text-primary mb-2">01 / selected work</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Projects</h2>
          </div>
          <p className="hidden sm:block font-mono text-xs text-text-muted">
            {projects.length.toString().padStart(2, "0")} repositories
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.name}
              className="group border border-border rounded-xl p-6 bg-background/80 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <div className="flex items-center gap-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md p-2 text-text-muted hover:bg-muted hover:text-primary transition-colors"
                    aria-label={`${project.name} GitHub`}
                  >
                    <Github size={18} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md p-2 text-text-muted hover:bg-muted hover:text-primary transition-colors"
                      aria-label={`${project.name} live`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-text-body text-sm leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs px-2 py-1 rounded border border-border/80 bg-muted/70 text-text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
