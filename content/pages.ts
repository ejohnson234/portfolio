import { visible, projects, initiatives, articles } from "./data";
export const pages: Record<string, [string, string]> = {
  about: [
    "About me",
    "I study accounting at Old Dominion University. I’m interested in how people read, question and use the numbers in front of them.",
  ],
  projects: [
    "Projects",
    "Four independent projects across accounting systems, audit, tax technology and consumer finance.",
  ],
  experience: [
    "Experience",
    "My independent work pairs accounting questions with software development, from designing journal controls to testing forecasts.",
  ],
  community: [
    "Community",
    "I’m interested in making financial information easier to use, especially for people navigating the tax system for the first time.",
  ],
  resume: ["Efemena Johnson", "Accounting, Analytics & Advocacy"],
  contact: [
    "Get in touch",
    "I welcome conversations about accounting internships, employment, research opportunities and academic or professional collaboration.",
  ],
  ...(visible(articles).length
    ? {
        insights: [
          "Insights",
          "Notes on accounting, analytics and financial accessibility.",
        ] as [string, string],
      }
    : {}),
};
for (const p of visible(projects))
  pages["projects/" + p.slug] = [p.name, p.summary];
for (const i of visible(initiatives))
  pages["community/" + i.slug] = [i.name, i.summary];
for (const a of visible(articles))
  pages["insights/" + a.slug] = [a.title, a.summary];
