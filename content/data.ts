export const profile = {
  name: "Efemena Johnson",
  pronouns: "She/They",
  school: "Old Dominion University",
  degree: "Bachelor of Science in Business Administration, Accounting",
  graduation: "December 2027",
  semester: "",
  github: "https://github.com/ejohnson234",
  linkedin: "https://www.linkedin.com/in/efemena-johnson-a2b01b22a/",
  email: "",
  pdf: "",
  biography: [
    "A balanced ledger answers one question. I want to know whether someone else can trace a number to its source and explain why it belongs there. That question guides how I approach financial reporting, audit and software testing.",
    "Taxation brings that same question closer to home. The difference between what someone earned and what reaches their bank account connects payroll systems, public policy and financial literacy. I’m exploring that connection through tax technology and community education.",
  ],
  honours: [] as string[],
  portrait: "",
  cumulative: "",
  deansList: "",
};
export const skills = {
  "Accounting & financial systems":
    "Double-entry bookkeeping, general ledgers, financial reporting, bank reconciliation and book-to-tax reconciliation",
  "Data & analytical methods":
    "Transaction validation, explainable anomaly detection, risk scoring, statistical analysis, forecasting and visualisation",
  Technology:
    "Python, SQL, PostgreSQL, FastAPI, React, TypeScript, Git, GitHub and automated testing",
  "Business technology":
    "Microsoft Excel, Power BI, accounting software, financial dashboards and workpaper automation",
};
export const affiliations: {
  organisation: string;
  classification: string;
  published: boolean;
}[] = [];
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
  imageHeight?: number;
  demo?: string;
  alt?: string;
  color: string;
  revision: string;
  verified: string;
  milestone: string;
  reconciliation?: [string, number][];
  objective: string;
  features: string[];
  caption?: string;
  flow: [string, string][];
  sections: Record<string, string>;
  published: boolean;
};
export const projects: Project[] = [
  {
    slug: "ledgerlab",
    verified: "2026-12-17",
    milestone: "Posting through close",
    features: ["Double-entry posting", "Bank reconciliation", "Period close"],
    revision: "a083ad119957288cfdd5a8c52f82a9a99ea21e02",
    objective:
      "Trace a sale through posting, settlement and reconciliation so a reviewer can explain the closing balance.",
    flow: [
      ["React", "Enter an invoice"],
      ["FastAPI", "Check the period and balance"],
      ["PostgreSQL", "Store journal lines"],
      ["Reporting API", "Aggregate posted activity"],
    ],
    caption:
      "The demo ledger shows $20,302 on each side. The entries below connect those totals to individual postings.",
    name: "LedgerLab",
    domain: "Accounting systems",
    status: "Implemented",
    published: true,
    stack: "React · TypeScript · FastAPI · PostgreSQL",
    imageHeight: 1140,
    image: "/ledgerlab.png",
    alt: "LedgerLab dashboard with equal debits and credits and recent posted entries",
    color: "#b8c9ba",
    summary:
      "A double-entry accounting platform that traces small business transactions from invoice to financial statements.",
    sections: {
      "The problem":
        "An invoice, a payment and a bank deposit can all describe the same sale. Recording each as revenue would overstate income. LedgerLab connects operational records to a common general ledger.",
      "From invoice to close":
        "The chart of accounts gives journal lines their classifications. Posting checks for balanced debits and credits and an open period. Customer invoices and vendor bills feed receivables and payables. Bank reconciliation connects cash activity to statement lines. Reports carry posted activity into financial statements and cash flow analysis.",
      "Posting controls":
        "A React client submits requests to a FastAPI service backed by PostgreSQL. Organisation membership limits access. The API checks posting dates against close controls and records an audit history.",
      Validation:
        "The documented 42-test suite covers invalid entries, duplicate requests, concurrent writes, reconciliation and fiscal close. The sample dashboard shows a balanced ledger. That equality alone cannot detect a posting to the wrong account.",
      "Limits & next steps":
        "Some controls depend on the API. Direct database access needs separate restrictions. A useful next test would trace a deliberate misclassification through every report.",
    },
  },
  {
    slug: "auditlens",
    verified: "2026-12-17",
    milestone: "Journal testing foundation",
    features: [
      "Import control totals",
      "Rule-based scoring",
      "Excel workpapers",
    ],
    revision: "0e0c0314053663762a80b71b85370e98a451b60e",
    objective:
      "Give each selection a reproducible score and preserve the evidence behind a reviewer’s decision.",
    flow: [
      ["Import", "Reconcile source totals"],
      ["Python", "Score peer deviations"],
      ["SQLAlchemy", "Persist versioned results"],
      ["React", "Inspect rule evidence"],
    ],
    caption:
      "Of 50,000 synthetic entries, 1,020 reach high priority. Several rules can flag the same entry.",
    name: "AuditLens",
    domain: "Audit analytics",
    status: "Synthetic evaluation",
    published: true,
    stack: "React · FastAPI · SQLAlchemy · Recharts",
    imageHeight: 1281,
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
    status: "Implemented",
    published: true,
    revision: "714cf5855377d6261cf3c37002cb2c24a9c51467",
    verified: "2026-12-17",
    milestone: "US-C-2025.1",
    stack: "Python · FastAPI · PostgreSQL · React · TypeScript · openpyxl",
    color: "#d7c8ab",
    image: "/taxbridge.png",
    imageHeight: 1000,
    alt: "TaxBridge corporate review for the synthetic Harbor Ridge Supply Inc. engagement",
    caption: "Harbor Ridge Supply Inc. · Synthetic 2025 corporate calculation",
    summary:
      "A corporate tax calculation and compliance engine that turns ledger balances into federal C corporation calculations and reproducible Excel workpapers.",
    features: [
      "Schedule M-1 reconciliation",
      "Independent Form 1120 calculation",
      "Depreciation elections",
    ],
    objective:
      "Trace an asset election from the general ledger to regular federal income tax, then reproduce the result from a saved revision.",
    flow: [
      ["React", "Review a CSV or XLSX trial balance and confirm facts."],
      ["FastAPI", "Validate ledger totals, eligibility and asset elections."],
      ["Python", "Compare Schedule M-1 with a separate Form 1120 calculation."],
      ["PostgreSQL", "Save a versioned calculation for Excel export."],
    ],
    reconciliation: [
      ["Book earnings", 365000],
      ["Permanent", 95000],
      ["Temporary", -211600],
      ["Taxable income", 248400],
    ],
    sections: {
      "The problem":
        "An asset can lose value at different rates for financial reporting and tax. How can a reviewer trace that difference when a single election changes the deduction?",
      "Permanent differences":
        "The federal provision adds $80,000. Meals, entertainment and a fine add $20,000. Removing $5,000 of exempt interest leaves a $95,000 increase.",
      "Temporary differences":
        "Tax depreciation exceeds the $110,000 book charge by $211,600. A reserve and accrual add $40,000, offset by a $40,000 prepaid insurance deduction.",
      "Two paths to income":
        "Schedule M-1 line 10 agrees with Form 1120 line 28 before special deductions. The second calculation subtracts $1,461,600 of deductions from $1,710,000 of income. Variance is $0. Both paths rely on the same facts.",
      "Research & controls":
        "The US-C-2025.1 rules link adjustments to ledger rows, statutory sources and supporting assumptions. Filing status, asset dates, class and election checks restrict the calculation to supported cases. Schedule M-3 cases stop for review.",
      "Excel workpapers":
        "The synthetic export contains 21 worksheets. Follow the asset from D-100 through Form 4562 to the return calculation in F-120. F-130 records regular tax. The workbook preserves calculated values, source references and revision history.",
      Validation:
        "85 backend tests passed on the reviewed revision. Checks cover invalid imports, eligibility boundaries, reconciliation, saved election changes and workbook cells compared with the original calculation.",
      "Limits & next steps":
        "This independent project covers a narrow 2025 domestic C corporation scenario. It cannot verify taxpayer evidence, prepare a complete return or file electronically. It excludes multistate and international tax, credits, CAMT and BEAT. It is neither an IRS-approved filing system nor a commercial preparation service or substitute for professional tax advice. Prior assets, carryforwards and reviewer sign-off remain future work.",
    },
  },
  {
    slug: "complaintiq",
    verified: "2026-12-17",
    milestone: "Complaint analytics",
    features: [
      "Snapshot validation",
      "Product and issue trends",
      "Forecast comparison",
    ],
    revision: "a147d358101c80ae30b0e17d6ee34a57c37eea55",
    objective:
      "Separate shifts in complaint mix from changes in total volume, then test how reliably past demand predicts the next quarter.",
    flow: [
      ["Python", "Validate and deduplicate"],
      ["PostgreSQL", "Retain snapshots"],
      ["FastAPI", "Serve monthly aggregates"],
      ["React", "Compare trends and products"],
    ],
    caption:
      "September’s 607 synthetic complaints represent a rise of 93 from August. The product mix gives that change context.",
    name: "ComplaintIQ",
    domain: "Consumer financial analytics",
    status: "Synthetic evaluation",
    published: true,
    stack: "React · TypeScript · FastAPI · PostgreSQL",
    imageHeight: 1278,
    image: "/complaintiq.png",
    alt: "ComplaintIQ overview with synthetic complaint volumes, monthly trends and issue breakdowns",
    color: "#c6c5d6",
    summary:
      "An analytics dashboard for exploring complaint patterns and forecasting service demand.",
    sections: {
      "Planning for demand":
        "A change in complaint volume can reflect a product issue, seasonal demand or a change in classification. Service teams need to see the mix behind the total.",
      "From records to trends":
        "A Python pipeline validates CSV records, removes duplicates and reconciles counts before activating a PostgreSQL snapshot. FastAPI serves monthly trends and issue breakdowns to a React dashboard. The synthetic fixture retained 19,531 of 19,534 rows. The exclusions were an invalid record, a duplicate and an out-of-scope mortgage.",
      "Forecasting method":
        "Two three-month forecasts repeat either the latest observation or the matching months a year earlier. Tests check mapping, rollback and separation of holdout data.",
      Evaluation:
        "The latest-value forecast had lower validation error. On the six holdout errors the seasonal forecast had lower mean absolute error at 50.67 complaints versus 68.17 for the latest value, but consistently underestimated demand.",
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
  if (
    project.image &&
    (!project.imageHeight || !project.alt?.trim() || !project.caption?.trim())
  )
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
