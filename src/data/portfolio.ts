export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  grade: string;
  documentUrl?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  track: "Data Analytics" | "AI/ML";
  category: string;
  featured?: boolean;
  order?: number;
  problem?: string;
  result?: string;
  work?: string;
  cardDescription?: string;
  tools?: string[];
  links?: {
    caseStudy?: boolean;
    github?: string;
    demo?: string;
    dashboard?: string;
    sql?: string;
    dashboardFile?: string;
    preprocessingNotebook?: string;
    edaNotebook?: string;
    sqlFolder?: string;
    daxMeasures?: string;
  };
  questions?: string[];
  data?: {
    source?: string;
    size?: string;
    type?: string;
    rawRows?: string;
    rawColumns?: string;
    cleanedRows?: string;
    cleanedColumns?: string;
    rawDescription?: string;
    cleanedDescription?: string;
    tables?: string[];
  };
  process?: string[];
  processSteps?: {
    title: string;
    tools?: string;
    description: string;
    details?: string[];
  }[];
  pipeline?: string[];
  dashboardPages?: {
    title: string;
    caption: string;
    image?: string;
    alt?: string;
  }[];
  atGlance?: {
    label: string;
    value: string;
  }[];
  findings?: string[];
  recommendations?: string[];
  tags?: string[];
  shortDescription?: string;
  problemObjective?: string;
  contributionSummary?: string;
  approachDetails?: string[];
  evaluationAndOutcome?: string[];
  stack?: string[];
  metrics?: string[];
  placeholder?: boolean;
  date?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  dashboardEmbedUrl?: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  employmentType: string;
  location: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
  technologies: string[];
}

export interface CertificationItem {
  title: string;
  organization: string;
  completionDate?: string;
  skills: string[];
  credentialUrl?: string;
  image?: string;
}

export interface PortfolioConfig {
  personal: {
    fullName: string;
    wordmark: string;
    professionalTitle: string;
    heroIntro: string;
    heroDescription: string;
    location: string;
    email: string;
    mobileNumber: string;
    mobileDisplay: string;
    githubUrl: string;
    linkedinUrl: string;
    resumeFile: string;
    resumeDownloadName: string;
    profilePhoto?: string;
    footerTagline: string;
    availability: string;
  };
  navigation: NavItem[];
  about: {
    summary: string;
    focusAreas: string;
    careerDirection: string;
    education: EducationItem[];
  };
  skills: SkillCategory[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioConfig = {
  personal: {
    fullName: "Shreyas Mahangade",
    wordmark: "Shreyas Mahangade",
    professionalTitle: "Fresher Data Analyst",
    heroIntro: "HELLO, I'M",
    heroDescription:
      "SQL · Power BI · Python | I turn messy data into decisions.",
    location: "Pune, Maharashtra, India",
    email: "shreyasmahangade1@gmail.com",
    mobileNumber: "+919322651611",
    mobileDisplay: "+91-9322651611",
    githubUrl: "https://github.com/shreyas3011",
    linkedinUrl: "https://www.linkedin.com/in/shreyas3011/",
    resumeFile: "/resume/shreyas_resume.pdf",
    resumeDownloadName: "shreyas_resume.pdf",
    // Optional: add a path like "/images/profile.jpg" inside public/ when ready
    profilePhoto: undefined,
    footerTagline:
      "Fresher Data Analyst · SQL · Power BI · Python",
    availability: "Open to work",
  },

  navigation: [
    { label: "Home", href: "/", id: "home" },
    { label: "About", href: "/about", id: "about" },
    { label: "Skills", href: "/skills", id: "skills" },
    { label: "Projects", href: "/projects", id: "projects" },
    { label: "Experience", href: "/experience", id: "experience" },
    { label: "Certifications", href: "/certifications", id: "certifications" },
    { label: "Education", href: "/education", id: "education" },
  ],

  about: {
    summary:
      "I'm a 2026 AI and Data Science graduate looking for Data Analyst roles. I work with SQL, Python, Power BI and Excel to clean data, find patterns and build dashboards that support decisions.",
    focusAreas:
      "I focus on cleaning data, finding useful patterns, and communicating results through clear reports and dashboards.",
    careerDirection:
      "I'm targeting Data Analyst and Business Analyst roles where I can use analysis and dashboards to support clear business decisions.",
    education: [
      {
        degree: "Bachelor of Engineering (B.E) Artificial Intelligence and Data Science",
        institution: "Savitribai Phule Pune University (SPPU), Pune",
        period: "2022 – 2026",
        grade: "CGPA: 8.23",
      },
      {
        degree: "Higher Secondary Certificate (12th)",
        institution: "Maharashtra State Board",
        period: "2020 – 2022",
        grade: "76%",
      },
      {
        degree: "Secondary School Certificate (10th)",
        institution: "Maharashtra State Board",
        period: "2019 – 2020",
        grade: "91%",
      },
    ],
  },

  skills: [
    {
      category: "Programming Languages",
      items: ["Python", "SQL", "JavaScript", "TypeScript"],
    },
    {
      category: "Data Analysis & Visualization",
      items: [
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
        "SciPy",
        "Power BI",
        "Looker Studio",
        "Tableau",
        "DAX",
        "Power Query",
        "Excel",
        "Pivot Tables",
        "Dashboard Development",
        "Exploratory Data Analysis",
        "Statistical Analysis",
      ],
    },
    {
      category: "Databases",
      items: [
        "MySQL",
        "PostgreSQL",
        "Neo4j",
        "OLTP",
        "OLAP",
        "Database Modeling",
      ],
    },
    {
      category: "Machine Learning",
      items: [
        "Scikit-Learn",
        "TensorFlow",
        "Deep Learning",
        "NLP",
        "Generative AI",
        "LLMs",
        "RAG",
        "Model Evaluation",
        "Hyperparameter Tuning",
      ],
    },
    {
      category: "Business Intelligence",
      items: [
        "KPI Analysis",
        "Data Modeling",
        "ETL",
        "Data Cleaning",
        "Reporting",
        "Forecasting",
        "A/B Testing",
        "Root Cause Analysis",
        "Storytelling with Data",
      ],
    },
    {
      category: "Tools & Cloud",
      items: [
        "Git & GitHub",
        "GitHub Actions",
        "Docker",
        "AWS (EC2/S3)",
        "Azure",
        "Linux",
      ],
    },
  ],

  projects: [
    {
      slug: "banking-client-segmentation-risk-analytics",
      title: "Banking Client Segmentation & Risk Analytics Dashboard",
      track: "Data Analytics",
      category: "Data Analytics & BI",
      tags: ["Power BI", "SQL", "Python"],
      featured: true,
      order: 1,
      problem:
        "A bank needs a clear view of who its clients are, their deposits, loans, risk and product use, to support segmentation, cross-selling and risk monitoring.",
      result: "",
      cardDescription:
        "43-column cleaned dataset, correlation analysis, 65 SQL queries, and a five-page Power BI dashboard.",
      tools: [
        "Python",
        "Pandas",
        "SQL",
        "Power BI",
        "DAX",
        "Jupyter Notebook",
        "scikit-learn",
      ],
      links: {
        caseStudy: true,
        github: "https://github.com/shreyas3011/Banking_Data_Analysis",
        demo: "[ADD]",
        preprocessingNotebook: "[ADD]",
        edaNotebook: "[ADD]",
        sqlFolder: "[ADD]",
        dashboardFile: "[ADD]",
      },
      questions: [
        "Who are our clients (age, nationality, occupation, loyalty tier)?",
        "How do income and wealth differ across segments?",
        "Which clients carry higher risk or debt?",
        "Where are the cross-sell opportunities?",
        "How are tenure and loyalty related to value?",
        "How do loans, deposits and fees look by advisor and banking relationship?",
      ],
      data: {
        source: "[ADD: real, public or sample data]",
        type: "[ADD: specify real, public or sample]",
        rawRows: "3,030",
        rawColumns: "25",
        cleanedRows: "2,940",
        cleanedColumns: "43",
        rawDescription: "Contains missing values and duplicate client IDs.",
        cleanedDescription: "One row per client.",
      },
      process: [],
      processSteps: [
        {
          title: "Cleaning",
          tools: "Python, Pandas",
          description:
            "Standardized column names, dates, numbers and categories; removed duplicate client IDs; handled missing values and added missing-value flags; checked outliers.",
        },
        {
          title: "Feature engineering",
          tools: "Python, Pandas, scikit-learn",
          description:
            "Built a scikit-learn preprocessing pipeline and engineered tenure, total deposits, total liabilities, debt-to-income, credit balance per card, log values, and tenure, age and income groups.",
        },
        {
          title: "SQL analysis",
          tools: "SQL",
          description:
            "Wrote 65 queries across 8 modules using CTEs, window functions and subqueries.",
          details: [
            "Customer Overview",
            "Income",
            "Risk",
            "Debt & Credit",
            "Product Holdings & Cross-Sell",
            "Tenure & Loyalty",
            "Wealth & Assets",
            "Advanced Insights",
          ],
        },
        {
          title: "Exploratory analysis",
          tools: "Jupyter Notebook",
          description:
            "Performed single-variable, category, segment, correlation and outlier analysis.",
        },
        {
          title: "Power BI",
          tools: "Power BI, DAX",
          description:
            "Created a data model with a client table and lookup tables, DAX measures, slicers and page navigation.",
        },
      ],
      pipeline: ["Raw CSV", "Python", "SQL", "EDA", "Power BI"],
      dashboardPages: [
        {
          title: "Home",
          caption: "Headline totals and navigation.",
          image: "[ADD]",
          alt: "Home page dashboard screenshot",
        },
        {
          title: "Loan Analysis",
          caption: "Bank loans, business lending and credit cards by segment.",
          image: "[ADD]",
          alt: "Loan Analysis dashboard screenshot",
        },
        {
          title: "Deposit Analysis",
          caption: "Deposits and account types by segment.",
          image: "[ADD]",
          alt: "Deposit Analysis dashboard screenshot",
        },
        {
          title: "Summary",
          caption: "All key measures in one view.",
          image: "[ADD]",
          alt: "Summary dashboard screenshot",
        },
        {
          title: "Drill Through",
          caption: "Client and advisor detail, including fees and engagement length.",
          image: "[ADD]",
          alt: "Drill Through dashboard screenshot",
        },
      ],
      atGlance: [
        { label: "Clients", value: "2,940" },
        { label: "Raw columns", value: "25" },
        { label: "SQL queries", value: "65" },
        { label: "Dashboard pages", value: "5" },
      ],
      findings: [],
      recommendations: [],
      shortDescription:
        "An end-to-end analysis of banking client data, from raw CSV to an interactive Power BI dashboard.",
      thumbnail: "[ADD]",
      thumbnailAlt: "Banking client segmentation dashboard screenshot",
    },
    {
      slug: "olist-ecommerce-analysis",
      title: "Olist E-Commerce Sales & Operations Analysis",
      track: "Data Analytics",
      category: "Data Analytics & BI",
      featured: true,
      order: 2,
      shortDescription:
        "An end-to-end analysis of the public Olist e-commerce dataset (Brazil), from CSV files to an interactive Power BI report.",
      problem:
        "A marketplace needs one view of sales, products, customers, delivery, reviews, payments and sellers.",
      cardDescription:
        "Sales, delivery, review, payment and seller analysis using PostgreSQL and Power BI.",
      tools: ["PostgreSQL", "SQL", "Power BI", "DAX", "Data Modeling"],
      links: {
        caseStudy: true,
        github: "[ADD]",
        demo: "[ADD]",
        sqlFolder: "[ADD]",
        daxMeasures: "[ADD]",
        dashboardFile: "[ADD]",
      },
      questions: [
        "How do revenue and orders change over time?",
        "Which product categories and locations bring the most revenue?",
        "How often are deliveries late, and where?",
        "How do ratings differ between late and on-time orders?",
        "How do customers pay?",
        "How do sellers perform?",
      ],
      data: {
        source: "Olist public dataset from Kaggle.",
        type: "9 source tables",
        tables: [
          "Customers",
          "Geolocation",
          "Products",
          "Sellers",
          "Orders",
          "Order items",
          "Payments",
          "Reviews",
          "Category translation",
        ],
      },
      processSteps: [
        {
          title: "Load source files",
          tools: "CSV, PostgreSQL",
          description: "Created the database tables and loaded the CSV files.",
        },
        {
          title: "Define relational structure",
          tools: "PostgreSQL",
          description: "Added primary keys, foreign keys and indexes.",
        },
        {
          title: "Build SQL views",
          tools: "SQL",
          description:
            "Built 5 views: product details, latest review per order, order and delivery details, sales, and payments per order.",
        },
        {
          title: "Prepare analysis fields",
          tools: "SQL",
          description:
            "Prepared English category name, delivery days and a late-delivery flag.",
        },
        {
          title: "Model and report",
          tools: "Power BI, DAX",
          description: "Created a date table and DAX measures in Power BI.",
        },
      ],
      pipeline: ["CSV", "PostgreSQL", "SQL views", "Power BI", "DAX"],
      metrics: [
        "Revenue",
        "GMV",
        "Orders",
        "Customers",
        "AOV",
        "YoY %",
        "Rolling 30-day revenue",
        "On-time %",
        "Late %",
        "Average delivery days",
        "Average rating",
        "Payment value",
        "Sellers",
        "Revenue per seller",
      ],
      dashboardPages: [
        {
          title: "Executive Overview",
          caption: "Headline KPIs, trends, categories, map and order status.",
          image: "[ADD]",
          alt: "Executive Overview dashboard screenshot",
        },
        {
          title: "Sales Trends",
          caption: "Revenue against last year and year-to-date.",
          image: "[ADD]",
          alt: "Sales Trends dashboard screenshot",
        },
        {
          title: "Category & Product",
          caption: "Category revenue, orders, value and ratings.",
          image: "[ADD]",
          alt: "Category & Product dashboard screenshot",
        },
        {
          title: "Customer Geography",
          caption: "Performance by state and city.",
          image: "[ADD]",
          alt: "Customer Geography dashboard screenshot",
        },
        {
          title: "Delivery & Logistics",
          caption: "Late orders and delivery time.",
          image: "[ADD]",
          alt: "Delivery & Logistics dashboard screenshot",
        },
        {
          title: "Reviews",
          caption: "Ratings and review groups.",
          image: "[ADD]",
          alt: "Reviews dashboard screenshot",
        },
        {
          title: "Payments",
          caption: "Payment types and installments.",
          image: "[ADD]",
          alt: "Payments dashboard screenshot",
        },
        {
          title: "Sellers",
          caption: "Seller revenue and location.",
          image: "[ADD]",
          alt: "Sellers dashboard screenshot",
        },
        {
          title: "Drill-through",
          caption: "Detail for a selected category.",
          image: "[ADD]",
          alt: "Drill-through dashboard screenshot",
        },
      ],
      atGlance: [
        { label: "Source tables", value: "9" },
        { label: "SQL views", value: "5" },
        { label: "Dashboard pages", value: "9" },
      ],
      findings: [],
      recommendations: [],
      thumbnail: "[ADD]",
      thumbnailAlt: "Olist e-commerce dashboard screenshot",
    },
    {
      slug: "sales-superstore-performance-dashboard",
      title: "Sales & Superstore Performance Dashboard",
      track: "Data Analytics",
      category: "BI",
      tags: ["Power BI", "Excel"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real business problem.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with the real process."],
      evaluationAndOutcome: ["TODO: replace with real outcomes and impact."],
      stack: ["Power BI", "Tableau", "Excel"],
      placeholder: true,
    },
    {
      slug: "ecommerce-retail-sql-analysis",
      title: "E-commerce / Retail SQL Analysis",
      track: "Data Analytics",
      category: "SQL",
      tags: ["SQL", "Advanced SQL"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real business problem.",
      contributionSummary: "TODO: replace with my real SQL contribution.",
      approachDetails: ["TODO: replace with CTEs, windows functions, and reporting logic."],
      evaluationAndOutcome: ["TODO: replace with real findings."],
      stack: ["SQL", "PostgreSQL"],
      placeholder: true,
    },
    {
      slug: "customer-churn-analysis",
      title: "Customer Churn Analysis",
      track: "Data Analytics",
      category: "Python",
      tags: ["Python", "EDA", "Dashboard"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real churn objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with EDA and modeling process."],
      evaluationAndOutcome: ["TODO: replace with real impact."],
      stack: ["Python", "Pandas", "Power BI"],
      placeholder: true,
    },
    {
      slug: "hr-attrition-analytics-dashboard",
      title: "HR Attrition Analytics Dashboard",
      track: "Data Analytics",
      category: "BI",
      tags: ["Power BI", "HR Analytics"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real employee attrition objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with the data model and dashboard process."],
      evaluationAndOutcome: ["TODO: replace with real findings."],
      stack: ["Power BI", "DAX", "Excel"],
      placeholder: true,
    },
    {
      slug: "vendor-supply-chain-performance",
      title: "Vendor / Supply-chain Performance Analytics",
      track: "Data Analytics",
      category: "Data Analytics",
      tags: ["SQL", "Power BI"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real supply-chain objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with the analysis process."],
      evaluationAndOutcome: ["TODO: replace with real impact."],
      stack: ["SQL", "Power BI", "Python"],
      placeholder: true,
    },
    {
      slug: "food-delivery-eda",
      title: "Zomato / Swiggy-style Food Delivery EDA",
      track: "Data Analytics",
      category: "Python",
      tags: ["Python", "EDA"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real EDA objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with cleaning and visualization steps."],
      evaluationAndOutcome: ["TODO: replace with real insights."],
      stack: ["Python", "Pandas", "Matplotlib"],
      placeholder: true,
    },
    {
      slug: "excel-dashboard-pivot-slicers",
      title: "Excel Dashboard with Pivot Tables and Slicers",
      track: "Data Analytics",
      category: "Excel",
      tags: ["Excel", "Pivot Tables"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real reporting objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with the workbook and dashboard process."],
      evaluationAndOutcome: ["TODO: replace with real findings."],
      stack: ["Excel", "Power Query", "Pivot Tables"],
      placeholder: true,
    },
    {
      slug: "ab-testing-analysis",
      title: "A/B Testing Analysis",
      track: "Data Analytics",
      category: "Python",
      tags: ["Python", "Statistics", "A/B Testing"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the experiment objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with experiment design and statistical testing."],
      evaluationAndOutcome: ["TODO: replace with real recommendation."],
      stack: ["Python", "SciPy", "Statistics"],
      placeholder: true,
    },
    {
      slug: "flood-landslide-prediction",
      title: "Flood & Landslide Prediction Capstone",
      track: "AI/ML",
      category: "ML",
      tags: ["Python", "ML", "Geospatial"],
      shortDescription: "TODO: replace with my real final-year project details.",
      problemObjective: "TODO: replace with the real prediction objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with data, modeling, and validation work."],
      evaluationAndOutcome: ["TODO: replace with real results."],
      stack: ["Python", "Scikit-Learn"],
      placeholder: true,
    },
    {
      slug: "web-scraping-automated-report",
      title: "Web Scraping + Automated Report",
      track: "Data Analytics",
      category: "Python",
      tags: ["Python", "Web Scraping", "Automation"],
      shortDescription: "TODO: replace with my real details.",
      problemObjective: "TODO: replace with the real reporting objective.",
      contributionSummary: "TODO: replace with my real contribution.",
      approachDetails: ["TODO: replace with extraction and report automation steps."],
      evaluationAndOutcome: ["TODO: replace with real impact."],
      stack: ["Python", "Web Scraping", "Reporting"],
      placeholder: true,
    },
  ],

  experience: [
    {
      company: "CodeCompete.ai",
      role: "Data Analyst Intern",
      employmentType: "Internship",
      location: "Remote",
      startDate: "Sep 2026",
      endDate: "Present",
      responsibilities: [],
      technologies: [],
    },
    {
      company: "eCommunity Chennai",
      role: "Machine Learning Intern",
      employmentType: "Internship",
      location: "Chennai, Tamil Nadu",
      startDate: "Jan 2026",
      endDate: "Mar 2026",
      responsibilities: [
        "Built Neo4j knowledge graph pipelines for supply chain disruption analysis, including schema design, data transformation, and graph querying.",
        "Supported AI/ML workflows through data preprocessing and graph-based insights for intelligent decision-making.",
      ],
      technologies: ["Neo4j", "Knowledge Graphs", "Python", "Graph Querying", "Data Preprocessing"],
    },
    {
      company: "Design Techno SERVICES PVT LTD",
      role: "Machine Learning Engineer Intern",
      employmentType: "Internship",
      location: "Pune, Maharashtra",
      startDate: "Feb 2025",
      endDate: "Jul 2025",
      responsibilities: [
        "Collaborated with cross-functional team members to build and tune classification models, improving accuracy by 18% through effective feature engineering and hyperparameter tuning with GridSearchCV.",
        "Automated preprocessing workflows using Pandas and NumPy, reducing data preparation time by 25% and streamlining model evaluation through cross-validation.",
      ],
      technologies: [
        "Python",
        "Scikit-Learn",
        "Pandas",
        "NumPy",
        "GridSearchCV",
        "Cross-Validation",
      ],
    },
    {
      company: "Newerlabs",
      role: "Data Science Intern",
      employmentType: "Internship",
      location: "Pune, Maharashtra",
      startDate: "Dec 2024",
      endDate: "Feb 2025",
      responsibilities: [
        "Extracted and analyzed business data using complex SQL queries to identify trends and KPI performance.",
        "Cleaned, validated, and transformed large datasets with Pandas, handling missing values and duplicates while performing EDA and resolving data quality issues for reporting.",
        "Built interactive Power BI dashboards with data modeling, DAX measures, and drill-through visuals to support business decisions.",
      ],
      technologies: ["SQL", "Python", "Pandas", "Power BI", "DAX", "EDA"],
    },
  ],

  certifications: [
    {
      title: "Data Science & Machine Learning",
      organization: "EduTech Warje, Pune",
      completionDate: "2025",
      skills: ["Data Science", "Machine Learning", "Python"],
      credentialUrl: undefined,
    },
    {
      title: "Foundations: Data, Data Everywhere",
      organization: "Coursera (Certified by Google)",
      completionDate: undefined,
      skills: ["Data Analytics", "Spreadsheets", "SQL", "Data Lifecycle"],
      credentialUrl: undefined,
    },
    {
      title: "SQL for Data Analysis and Business Insights Specialization",
      organization: "Coursera",
      completionDate: undefined,
      skills: ["SQL", "Data Analysis", "Business Insights"],
      credentialUrl: undefined,
    },
  ],
};
