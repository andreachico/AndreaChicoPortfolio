const skillCategories = [
  {
    title: "Frontend Development",
    skills: [
      "React", "Next.js", "React Admin", "Vue.js", "TypeScript", "JavaScript (ES6+)",
      "HTML5", "CSS3", "SCSS", "Tailwind CSS", "Bootstrap", "Responsive Design",
    ],
  },
  {
    title: "Backend & Frameworks",
    skills: ["REST APIs", "GraphQL", "PHP Symfony", "Node.js", "Go", "Python", "Prisma"],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git", "GitLab", "GitHub", "CI/CD", "Docker", "npm", "Webpack", "Vite",
      "AWS", "Camunda (BPMN/DMN)", "Formsflow.ai", "Shopify",
    ],
  },
  {
    title: "Testing & QA",
    skills: ["Playwright", "Jest", "Vitest", "Postman", "Insomnia"],
  },
  {
    title: "Design & Collaboration",
    skills: ["Figma", "Sketch", "Miro", "Jira", "Confluence", "OpenProject", "Agile/Scrum"],
  },
];

const TechStack = () => {
  return (
    <section id="skills" className="min-h-[calc(100svh-4rem)] flex items-center px-6 py-12">
      <div className="w-full max-w-5xl mx-auto">
        <p className="font-mono text-sm text-primary mb-2">02 / toolchain</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">Technical Skills</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border border-border bg-card/70 p-5 transition-colors hover:border-primary/40"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-primary mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-muted/80 text-text-body border border-border/80"
                  >
                    {skill}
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

export default TechStack;
