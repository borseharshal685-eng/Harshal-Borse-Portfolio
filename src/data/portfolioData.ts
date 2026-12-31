export interface CaseStudy {
  problem: string;
  dataInput: string;
  technology: string;
  process: string;
  analysis: string;
  result: string;
  keyInsights: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  technologies: string[];
  description: string;
  bullets?: string[];
  keyOutcome: string;
  githubUrl?: string;
  demoUrl?: string;
  caseStudy: CaseStudy;
  badge: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location: string;
  type: string;
  responsibilities: string[];
  technologies?: string[];
  keyHighlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institute: string;
  duration: string;
  field: string;
  details?: string;
}

export interface SkillItem {
  name: string;
  description: string;
  highlight?: boolean;
}

export interface SkillGroup {
  category: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export interface DataJourneyStep {
  id: string;
  step: string;
  title: string;
  description: string;
  icon: string;
  details: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Harshal Borse",
    roleHeadline: "Data Analyst",
    tagline: "Data Analyst | Python | SQL | Microsoft Excel | Power BI | DAX",
    subHeadline: "Turning raw data into KPI reports and actionable business insights.",
    email: "borseharsha1685@gmail.com",
    location: "Nashik, India",
    phone: "+91 93715 30520",
    phoneHref: "tel:+919371530520",
    linkedinUrl: "https://www.linkedin.com/in/harshal-borse1809",
    linkedinDisplay: "linkedin.com/in/harshal-borse1809",
    githubUrl: "https://github.com/borseharshal685-eng",
    githubDisplay: "github.com/borseharshal685-eng",
    resumePdfPath: "/Harshal_Borse_Resume.pdf",
    photoUrl: "/images/harshal_borse_hero_blended.jpg",
    avatarUrl: "/images/harshal_borse_avatar.jpg",
    statusBadge: "Open to Data & Business Analyst Roles",
  },

  summary: `Data Analyst with a Bachelor of Computer Applications (BCA) and internship experience in data cleaning, exploratory data analysis (EDA) and Power BI dashboard development. Skilled in Python (Pandas, NumPy), SQL, Microsoft Excel and DAX, turning raw data into KPI reports and actionable business insights. Also experienced in data annotation, RLHF datasets and LLM evaluation through project work with Snorkel AI. Seeking an entry-level Data Analyst or Business Analyst role.`,

  heroBadges: [
    { name: "Python", category: "Code" },
    { name: "SQL", category: "Database" },
    { name: "Power BI", category: "BI" },
    { name: "Excel", category: "Spreadsheet" },
    { name: "DAX", category: "BI" },
    { name: "Pandas", category: "Analytics" },
    { name: "NumPy", category: "Analytics" },
  ],

  quickStats: [
    {
      id: "stat-projects",
      targetNumber: 3,
      suffix: "",
      label: "Projects",
      sublabel: "HR Analytics, Seva Setu & Snorkel AI data project",
    },
    {
      id: "stat-skills",
      targetNumber: 5,
      suffix: "",
      label: "Core Tools",
      sublabel: "Python, SQL, Excel, Power BI, DAX",
    },
    {
      id: "stat-experience",
      targetNumber: 2,
      suffix: "",
      label: "Professional Experience",
      sublabel: "Bits And Bytes Services Internship & Snorkel AI Project",
    },
    {
      id: "stat-quality",
      targetNumber: 3,
      suffix: "",
      label: "Certifications & Simulations",
      sublabel: "Deloitte, Excel (Forage) & Core Java",
    },
  ],

  dataJourney: [
    {
      id: "step-data",
      step: "DATA",
      title: "Data Ingestion",
      description: "Aggregating raw logs, transactional records, and benchmark data from multiple sources.",
      icon: "Database",
      details: "Establishing structured pipelines and schema mapping across CSV, relational databases, and task logs.",
    },
    {
      id: "step-clean",
      step: "CLEAN",
      title: "Cleaning & Validation",
      description: "Handling missing values, deduplication, type casting, and anomaly filtering.",
      icon: "Filter",
      details: "Ensuring 100% data integrity, removing biases, and validating integrity constraints before analysis.",
    },
    {
      id: "step-analyze",
      step: "ANALYZE",
      title: "Exploration & Modeling",
      description: "Executing statistical queries, EDA, trend analysis, and pattern discovery.",
      icon: "LineChart",
      details: "Uncovering underlying distributions, correlation drivers, and model failure modes.",
    },
    {
      id: "step-visualize",
      step: "VISUALIZE",
      title: "Visual Dashboarding",
      description: "Translating tabular metrics into intuitive Power BI, Excel, and interactive web charts.",
      icon: "BarChart3",
      details: "Crafting multi-attribute filters, KPI summary tiles, and executive-ready visual hierarchy.",
    },
    {
      id: "step-insight",
      step: "INSIGHT",
      title: "Actionable Insights",
      description: "Delivering concrete strategic findings to guide product decisions and AI alignment.",
      icon: "Lightbulb",
      details: "Closing the loop with clear data-driven recommendations that improve operational efficiency.",
    },
  ] as DataJourneyStep[],

  aboutProfile: {
    role: "Data Analyst",
    focus: "Data Cleaning • EDA • Power BI Dashboards",
    tools: "Python (Pandas, NumPy) • SQL • Excel • Power BI • DAX",
    interest: "Entry-level Data Analyst or Business Analyst Role",
  },

  skillGroups: [
    {
      category: "Languages & Tools",
      icon: "Code2",
      description: "Core languages and tools used for querying, analysis and reporting.",
      skills: [
        { name: "Python (Pandas, NumPy)", description: "Data cleaning, transformation and exploratory analysis with Pandas and NumPy", highlight: true },
        { name: "SQL", description: "Querying and analyzing data to support business performance reviews", highlight: true },
        { name: "Microsoft Excel", description: "Data analysis, charts, dashboards and task automation", highlight: true },
        { name: "Power BI", description: "Interactive dashboards and reports tracking business KPIs, trends and performance metrics", highlight: true },
        { name: "DAX", description: "Measures and KPI cards for comparative dashboard analysis", highlight: true },
      ],
    },
    {
      category: "Data Analysis",
      icon: "LineChart",
      description: "Preparing structured, reliable datasets and extracting patterns from them.",
      skills: [
        { name: "EDA", description: "Exploratory data analysis to surface patterns and trends", highlight: true },
        { name: "Data Cleaning", description: "Preparing raw data into structured datasets for business analysis", highlight: true },
        { name: "Data Validation", description: "Checking datasets for accuracy and consistency", highlight: false },
        { name: "Data Transformation", description: "Reshaping and structuring data for analysis and reporting", highlight: false },
        { name: "Data Mining", description: "Discovering useful patterns within datasets", highlight: false },
        { name: "Statistical Analysis", description: "Applying statistics to interpret data and support findings", highlight: false },
      ],
    },
    {
      category: "Visualization & BI",
      icon: "BarChart3",
      description: "Turning raw data into KPI reports and actionable business insights.",
      skills: [
        { name: "Dashboard Development", description: "Building interactive dashboards for business and HR analytics", highlight: true },
        { name: "Data Visualization", description: "Presenting data through clear, readable visuals", highlight: true },
        { name: "KPI Reporting", description: "Tracking business KPIs and performance metrics", highlight: true },
        { name: "Business Reporting", description: "Presenting findings to support business performance reviews", highlight: false },
        { name: "Trend Analysis", description: "Identifying trends across business and workforce data", highlight: false },
      ],
    },
    {
      category: "AI Data Operations",
      icon: "Cpu",
      description: "Project experience with AI training data, RLHF datasets and LLM evaluation.",
      skills: [
        { name: "Data Annotation", description: "Annotating and structuring AI training data following detailed guidelines", highlight: true },
        { name: "RLHF", description: "Contributing to RLHF datasets that improve model quality", highlight: true },
        { name: "LLM & AI Model Evaluation", description: "Evaluating large language model (LLM) responses", highlight: true },
        { name: "Dataset Preparation", description: "Preparing structured datasets for AI workflows", highlight: false },
        { name: "Data Quality Checks", description: "Keeping annotations accurate and consistent across evaluation workflows", highlight: false },
      ],
    },
    {
      category: "Soft Skills",
      icon: "Users",
      description: "Professional strengths that support effective analysis and teamwork.",
      skills: [
        { name: "Analytical Thinking", description: "Breaking down problems through data-driven reasoning", highlight: true },
        { name: "Problem-Solving", description: "Finding practical solutions to business and data challenges", highlight: true },
        { name: "Attention to Detail", description: "Maintaining accuracy and consistency in data work", highlight: true },
        { name: "Research", description: "Investigating information to support analysis", highlight: false },
        { name: "Team Collaboration", description: "Working effectively with teams to deliver results", highlight: false },
      ],
    },
  ] as SkillGroup[],

  experience: [
    {
      id: "bits-and-bytes",
      organization: "Bits And Bytes Services (OPC) Pvt. Ltd. Nashik",
      role: "Data Analytics Intern",
      duration: "Jun 2026 – Dec 2026",
      location: "Nashik, India",
      type: "Internship",
      responsibilities: [
        "Performed EDA, data cleaning and transformation to prepare structured datasets for business analysis.",
        "Built interactive Power BI dashboards and reports to track business KPIs, trends and performance metrics.",
        "Queried and analyzed data with SQL and Excel, presenting findings to support business performance reviews.",
        "Delivered workforce, sales performance and profitability analytics projects that surfaced actionable insights.",
      ],
      technologies: [
        "Power BI",
        "SQL",
        "Python (Pandas, NumPy)",
        "Microsoft Excel",
        "DAX",
        "EDA",
      ],
      keyHighlights: [
        "Workforce Analytics",
        "Sales Performance",
        "Profitability Analytics",
        "KPI Reporting",
        "Data Cleaning & Transformation",
      ],
    },
    {
      id: "snorkel-ai",
      organization: "Snorkel AI",
      role: "AI Data Development (Project)",
      duration: "",
      location: "",
      type: "Project",
      responsibilities: [
        "Annotated and structured AI training data following detailed evaluation guidelines.",
        "Evaluated large language model (LLM) responses and contributed to RLHF datasets that improve model quality.",
        "Ran data quality checks to keep annotations accurate and consistent across evaluation workflows.",
      ],
      technologies: [
        "Data Annotation",
        "RLHF",
        "LLM Evaluation",
        "Dataset Preparation",
        "Data Quality Checks",
      ],
      keyHighlights: [
        "AI Training Data",
        "RLHF Datasets",
        "LLM Quality Evaluation",
        "Annotation Consistency",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: "hr-attrition-dashboard",
      name: "HR Analytics & Employee Attrition Dashboard",
      category: "Power BI, DAX",
      technologies: ["Power BI", "DAX"],
      description: "Built an HR dashboard on the IBM HR dataset (1,470 employees) covering demographics, salary trends and attrition.",
      bullets: [
        "Built an HR dashboard on the IBM HR dataset (1,470 employees) covering demographics, salary trends and attrition.",
        "Designed KPI cards and DAX measures comparing attrition by department, role, age, salary, overtime and tenure.",
        "Identified high-attrition departments and overtime-linked risk factors to guide HR retention decisions.",
      ],
      keyOutcome: "Identified high-attrition departments and overtime-linked risk factors to guide HR retention decisions.",
      githubUrl: "https://github.com/borseharshal685-eng",
      badge: "Power BI Dashboard",
      caseStudy: {
        problem: "Understanding employee demographics, salary trends and attrition factors across departments and roles to support HR retention decisions.",
        dataInput: "IBM HR dataset (1,470 employees) covering department, role, age, salary, overtime and tenure.",
        technology: "Power BI, DAX",
        process: "Built an HR dashboard on the IBM HR dataset (1,470 employees) covering demographics, salary trends and attrition.",
        analysis: "Designed KPI cards and DAX measures comparing attrition by department, role, age, salary, overtime and tenure.",
        result: "Identified high-attrition departments and overtime-linked risk factors to guide HR retention decisions.",
        keyInsights: "High-attrition departments and overtime-linked risk factors surfaced to guide HR retention decisions.",
      },
    },
    {
      id: "sevasetu",
      name: "Seva Setu – NGO & Donation Platform",
      category: "SQL, Full-Stack Web Development",
      technologies: ["SQL", "Full-Stack Web Development"],
      description: "Designed a donation platform to digitize NGO operations, volunteer coordination and beneficiary tracking.",
      bullets: [
        "Designed a donation platform to digitize NGO operations, volunteer coordination and beneficiary tracking.",
        "Implemented fund-utilization dashboards and role-based access control, improving transparency and accountability.",
      ],
      keyOutcome: "Implemented fund-utilization dashboards and role-based access control, improving transparency and accountability.",
      githubUrl: "https://github.com/borseharshal685-eng",
      badge: "Full-Stack Platform",
      caseStudy: {
        problem: "Digitizing NGO operations, volunteer coordination and beneficiary tracking while improving transparency and accountability.",
        dataInput: "NGO operations, volunteer coordination, beneficiary tracking and fund-utilization data.",
        technology: "SQL, Full-Stack Web Development",
        process: "Designed a donation platform to digitize NGO operations, volunteer coordination and beneficiary tracking.",
        analysis: "Implemented fund-utilization dashboards and role-based access control across platform operations.",
        result: "Improved transparency and accountability through fund-utilization dashboards and role-based access control.",
        keyInsights: "Fund-utilization dashboards and role-based access control strengthen NGO operational transparency and accountability.",
      },
    },
  ] as ProjectItem[],

  education: [
    {
      id: "bca",
      degree: "Bachelor of Computer Applications (BCA)",
      institute: "Vishwalata College of Arts, Commerce & Science, Savitribai Phule Pune University",
      duration: "2023 – 2026",
      field: "Computer Applications",
      details: "CGPA: 7.27/10",
    },
    {
      id: "hsc",
      degree: "Higher Secondary Certificate (HSC), Commerce",
      institute: "New English School, Taharabad",
      duration: "2021 – 2023",
      field: "Commerce",
    },
  ] as EducationItem[],

  certifications: [
    {
      title: "Deloitte Data Analytics Job Simulation",
      issuer: "Forage",
      focus: "Data analysis and forensic technology tasks",
      date: "Nov 2026",
    },
    {
      title: "Excel Skills Job Simulation",
      issuer: "Forage",
      focus: "Data analysis, charts, dashboards and task automation in Excel",
      date: "Oct 2026",
    },
    {
      title: "Core Java – Course & Project Development",
      issuer: "Smart India Institute, Yeola",
      focus: "",
      date: "Mar 2026",
    },
  ],

  // Interactive Retail Sales Dashboard Demonstration Data
  sampleDashboard: {
    disclaimer: "Illustrative Demo Data — Not Real Business Data",
    timePeriods: ["All Time", "Q1 (Jan - Mar)", "Q2 (Apr - Jun)", "Q3 (Jul - Sep)", "Q4 (Oct - Dec)"],
    categories: ["All Categories", "Electronics", "Home & Kitchen", "Apparel", "Health & Beauty", "Books & Media"],
    regions: ["All Regions", "North", "South", "East", "West"],

    monthlyData: [
      { month: "Jan", revenue: 42500, orders: 380, target: 40000, quarter: "Q1" },
      { month: "Feb", revenue: 39800, orders: 345, target: 40000, quarter: "Q1" },
      { month: "Mar", revenue: 47200, orders: 412, target: 42000, quarter: "Q1" },
      { month: "Apr", revenue: 51300, orders: 460, target: 45000, quarter: "Q2" },
      { month: "May", revenue: 56900, orders: 495, target: 48000, quarter: "Q2" },
      { month: "Jun", revenue: 54100, orders: 470, target: 50000, quarter: "Q2" },
      { month: "Jul", revenue: 62400, orders: 530, target: 55000, quarter: "Q3" },
      { month: "Aug", revenue: 59800, orders: 510, target: 56000, quarter: "Q3" },
      { month: "Sep", revenue: 64100, orders: 560, target: 60000, quarter: "Q3" },
      { month: "Oct", revenue: 68900, orders: 590, target: 65000, quarter: "Q4" },
      { month: "Nov", revenue: 84200, orders: 740, target: 75000, quarter: "Q4" },
      { month: "Dec", revenue: 91500, orders: 810, target: 80000, quarter: "Q4" },
    ],

    categoryData: [
      { category: "Electronics", revenue: 268400, percentage: 37, color: "#38BDF8" },
      { category: "Home & Kitchen", revenue: 162100, percentage: 22, color: "#818CF8" },
      { category: "Apparel", revenue: 137800, percentage: 19, color: "#22C55E" },
      { category: "Health & Beauty", revenue: 96300, percentage: 13, color: "#F59E0B" },
      { category: "Books & Media", revenue: 58100, percentage: 9, color: "#EC4899" },
    ],

    regionalData: [
      { region: "North", sales: 225600, share: "31%", growth: "+14.2%" },
      { region: "West", sales: 204300, share: "28%", growth: "+11.8%" },
      { region: "South", sales: 181900, share: "25%", growth: "+9.4%" },
      { region: "East", sales: 110900, share: "16%", growth: "+6.1%" },
    ],

    topProducts: [
      { rank: 1, name: "Noise-Cancelling Wireless Headphones", category: "Electronics", units: 1420, revenue: 85200, rating: 4.8 },
      { rank: 2, name: "Smart Ergonomic Office Chair", category: "Home & Kitchen", units: 530, revenue: 68900, rating: 4.7 },
      { rank: 3, name: "Mechanical Coding Keyboard (RGB)", category: "Electronics", units: 980, revenue: 58800, rating: 4.9 },
      { rank: 4, name: "Performance Running Shoes", category: "Apparel", units: 750, revenue: 45000, rating: 4.6 },
      { rank: 5, name: "Hydrating Skincare Essentials Set", category: "Health & Beauty", units: 1100, revenue: 38500, rating: 4.7 },
    ],
  },
};
