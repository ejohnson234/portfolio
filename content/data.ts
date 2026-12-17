export const profile = {
  name: "Efemena Johnson",
  pronouns: "She/They",
  school: "Old Dominion University",
  degree: "Bachelor of Science in Business Administration, Accounting",
  graduation: "December 2027",
  semester: "Fall 2026 semester GPA 4.0",
  github: "https://github.com/ejohnson234",
  linkedin: "https://www.linkedin.com/in/efemena-johnson-a2b01b22a/",
  email: "",
  pdf: "",
  portrait: "",
  cumulative: "",
  deansList: "",
};
export const skills = {
  "Accounting & finance":
    "Financial and managerial accounting, double-entry bookkeeping, reporting, taxation and accounting information systems",
  "Programming & data":
    "Python, SQL, statistical analysis, data analysis and database systems",
  "Business technology":
    "Microsoft Excel, Power BI, financial dashboards, data visualisation and accounting software",
  "Software development":
    "Git, GitHub, API integration, full-stack development, software testing and technical documentation",
};
export const affiliations = [
  "American Institute of Certified Public Accountants",
  "Virginia Society of Certified Public Accountants",
  "National Association of Black Accountants",
];
export const credentials: {
  name: string;
  status: "Completed" | "In progress";
}[] = [
  {
    name: "IRS Volunteer Income Tax Assistance certification",
    status: "Completed",
  },
  { name: "Intuit QuickBooks certification, Level 1", status: "In progress" },
];
type Role = {
  kind:
    "Employment" | "Leadership" | "Internship" | "Research" | "Volunteering";
  employer: string;
  position: string;
  location: string;
  start: string;
  end: string;
  responsibilities: string;
  accomplishments: string;
  skills: string;
  published: boolean;
};
export const roles: Role[] = [];
export const initiatives = [
  {
    slug: "first-file",
    name: "First File",
    status: "In development",
    summary:
      "A tax education initiative for first-time workers, students, immigrants and underserved communities.",
    body: "What is the difference between tax withheld and tax owed? Where does a first-time filer find those numbers? First File aims to help people ask these questions before they sit down with a return. The proposed materials would pair plain language with examples of common tax documents.",
    published: true,
  },
];
export type Article = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  category: string;
  minutes: number;
  mdx: string;
  references: { title: string; url: string }[];
  published: boolean;
};
export const articles: Article[] = [];
export type Project = {
  slug: string;
  name: string;
  domain: string;
  status: string;
  summary: string;
  stack: string;
  image?: string;
  demo?: string;
  alt?: string;
  color: string;
  sections: Record<string, string>;
  published: boolean;
};
export const projects: Project[] = [
  {
    slug: "ledgerlab",
    name: "LedgerLab",
    domain: "Accounting systems",
    status: "Implemented",
    published: true,
    stack: "React · TypeScript · FastAPI · PostgreSQL",
    image: "/ledgerlab.png",
    alt: "LedgerLab dashboard with equal debits and credits and supporting journal lines",
    color: "#b8c9ba",
    summary:
      "A double-entry accounting platform that traces small business transactions from invoice to financial statements.",
    sections: {
      "The problem":
        "An invoice, a payment and a bank deposit can all describe the same sale. Recording each as revenue would overstate income. LedgerLab connects operational records to a common general ledger.",
      "From invoice to close":
        "The chart of accounts gives journal lines their classifications. Posting checks for balanced debits and credits and an open period. Customer invoices and vendor bills feed receivables and payables. Bank reconciliation connects cash activity to statement lines. Reports carry posted activity into financial statements and cash flow analysis.",
      "Architecture & controls":
        "A React client submits requests to a FastAPI service backed by PostgreSQL. Organisation membership limits access. The API checks posting dates against close controls and records an audit history.",
      Validation:
        "The documented 42-test suite covers invalid entries, duplicate requests, concurrent writes, reconciliation and fiscal close. The sample dashboard shows a balanced ledger. That equality alone cannot detect a posting to the wrong account.",
      "Limits & next steps":
        "Some controls depend on the API. Direct database access needs separate restrictions. A useful next test would trace a deliberate misclassification through every report.",
    },
  },
  {
    slug: "auditlens",
    name: "AuditLens",
    domain: "Audit analytics",
    status: "Synthetic evaluation",
    published: true,
    stack: "React · FastAPI · SQLAlchemy · Recharts",
    image: "/auditlens.png",
    alt: "AuditLens engagement overview with journal activity and risk indicators",
    color: "#becbd6",
    summary:
      "A journal testing tool that shows reviewers why specific entries merit a closer look.",
    sections: {
      "Choosing a sample":
        "An unusual journal can be routine for a particular business. Reviewers need a reconciled population and a reason for each selection before they can evaluate a possible control failure.",
      "Evidence trail":
        "The FastAPI service validates imports against control totals and stores versioned runs through SQLAlchemy. The React interface connects lines to source rows, peer medians and individual rules. Reviewers can save a rationale and export an Excel workpaper.",
      "Scoring method":
        "A weekend posting adds eight points. An unusually large debit relative to peers can add thirty. Each indicator fires once per entry, with a ceiling of 100 and an illustrative review threshold of 40.",
      Validation:
        "Repository tests cover quarantine, repeatability and sparse populations. In one documented synthetic run, 1,020 selections captured 449 injected examples. Ranking by amount alone found more injections in the top 100.",
      "Limits & next steps":
        "The score indicates review priority. It cannot establish fraud or measure its probability. A next study could compare thresholds across industries with different business hours.",
    },
  },
  {
    slug: "taxbridge",
    name: "TaxBridge",
    domain: "Tax technology",
    status: "Concept",
    published: true,
    stack: "Stack undecided",
    color: "#d7c8ab",
    summary:
      "A proposed corporate tax workflow for reconciling book income with taxable income.",
    sections: {
      "The problem":
        "Accounting income and taxable income can differ when expenses follow different recognition rules. A preparer needs to explain each adjustment to a reviewer.",
      "Proposed scope":
        "The project outline connects book-to-tax reconciliation, adjustments, depreciation schedules and automated workpapers. One possible teaching example would follow a single asset through two depreciation schedules.",
      "Evidence & limitations":
        "The main branch contains a project description only. Architecture, implementation, screenshots, validation and results remain unverified. This concept is educational and offers no individual tax advice or filing service.",
      "Next step":
        "Define a fictional asset and reconcile an example by hand before implementing or testing a calculation.",
    },
  },
  {
    slug: "complaintiq",
    name: "ComplaintIQ",
    domain: "Consumer financial analytics",
    status: "Synthetic evaluation",
    published: true,
    stack: "React · TypeScript · FastAPI · PostgreSQL",
    image: "/complaintiq.png",
    alt: "ComplaintIQ overview with synthetic complaint volumes, monthly trends and issue breakdowns",
    color: "#c6c5d6",
    summary:
      "An analytics dashboard for exploring complaint patterns and forecasting service demand.",
    sections: {
      "Planning for demand":
        "A change in complaint volume can reflect a product issue, seasonal demand or a change in classification. Service teams need to see the mix behind the total.",
      "From records to trends":
        "A Python pipeline validates CSV records, removes duplicates and reconciles counts before activating a PostgreSQL snapshot. FastAPI serves monthly trends and issue breakdowns to a React dashboard. The synthetic fixture retained 19,531 of 19,534 rows.",
      "Forecasting method":
        "Two three-month forecasts repeat either the latest observation or the matching months a year earlier. Tests check mapping, rollback and separation of holdout data.",
      Evaluation:
        "The latest-value forecast had lower validation error. On the six holdout errors the seasonal forecast had lower mean absolute error at 50.67 complaints, but consistently underestimated demand.",
      "Limits & next steps":
        "These simulated patterns cannot measure risk at a real institution. A future evaluation could compare historical releases of public complaint data to account for publication delays.",
    },
  },
];
export function visible<T extends { published: boolean }>(items: T[]) {
  return items.filter((item) => item.published);
}
export const repository = (p: Project) => profile.github + "/" + p.slug;
for (const items of [projects, articles, initiatives]) {
  const seen = new Set<string>();
  for (const item of items)
    if (item.published) {
      if (
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(item.slug) ||
        seen.has(item.slug) ||
        Object.values(item).some((v) => typeof v === "string" && !v.trim())
      )
        throw Error("Invalid published record " + item.slug);
      seen.add(item.slug);
    }
}

for (const role of visible(roles)) {
  if (
    Object.values(role).some(
      (value) => typeof value === "string" && !value.trim(),
    )
  )
    throw Error("Incomplete published role");
}
for (const project of visible(projects)) {
  if (project.image && !project.alt?.trim())
    throw Error("Missing screenshot description for " + project.slug);
}
for (const article of visible(articles)) {
  if (
    !Number.isInteger(article.minutes) ||
    article.minutes < 1 ||
    !/^\d{4}-\d{2}-\d{2}$/.test(article.date) ||
    !Number.isFinite(Date.parse(article.date)) ||
    article.references.some(
      (ref) => !ref.title.trim() || new URL(ref.url).protocol !== "https:",
    )
  )
    throw Error("Invalid article metadata for " + article.slug);
}
