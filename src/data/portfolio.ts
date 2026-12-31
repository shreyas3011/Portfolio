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
  tools?: string[];
  links?: {
    caseStudy?: boolean;
    github?: string;
    demo?: string;
    dashboard?: string;
    sql?: string;
    dashboardFile?: string;
  };
  questions?: string[];
  data?: {
    source?: string;
    size?: string;
    type?: string;
  };
  process?: string[];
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
      metrics: ["0.63 risk-income correlation", "40+ engineered features", "13 DAX measures"],
      featured: true,
      order: 1,
      problem: "[ADD]",
      result: "[ADD]",
      work:
        "End-to-end banking client data pipeline, multi-domain SQL analysis, correlation modeling across 40+ engineered features, and a star-schema Power BI dashboard with advisor-level drill-through.",
      tools: ["Python", "Pandas", "SQL", "Power BI", "DAX", "Jupyter Notebook"],
      links: {
        caseStudy: true,
        github: "[ADD]",
        demo: "[ADD]",
        dashboard: "[ADD]",
        sql: "[ADD]",
        dashboardFile: "[ADD]",
      },
      questions: ["[ADD]"],
      data: {
        source: "[ADD]",
        size: "[ADD]",
        type: "[ADD]",
      },
      process: [
        "Cleaned banking client records with Python and Pandas.",
        "Analyzed multiple business domains using SQL.",
        "Modeled relationships across 40+ engineered features.",
        "Built a star-schema Power BI dashboard with advisor-level drill-through.",
      ],
      findings: ["[ADD]"],
      recommendations: ["[ADD]"],
      shortDescription:
        "End-to-end banking client data pipeline, multi-domain SQL analysis, correlation modeling across 40+ engineered features, and a star-schema Power BI dashboard with advisor-level drill-through.",
      problemObjective:
        "Clean multi-domain customer banking records, investigate relationships between client risk ratings and income across business segments, and deliver an interactive BI model for advisor-level decision-making.",
      contributionSummary:
        "Built the Python data-cleaning pipeline, authored SQL queries across 8 business domains, conducted correlation analysis in a 17-section Jupyter notebook, and designed the star-schema Power BI dashboard with 13 DAX measures.",
      approachDetails: [
        "Engineered an end-to-end data pipeline cleaning customer records in Python (pandas), resolving missing values via a flag-and-impute strategy, removing duplicate records, and handling outliers with IQR-based clipping to improve data integrity.",
        "Wrote SQL queries across 8 business domains using window functions, CTEs, and subqueries to analyze risk and income.",
        "Conducted exploratory data analysis and correlation analysis across 40+ engineered features in a 17-section Jupyter notebook.",
        "Built a Power BI dashboard with 13 DAX measures on a star-schema model, including drill-through views for advisor-level detail.",
      ],
      evaluationAndOutcome: [
        "Uncovered a 0.63 correlation between customer risk rating and income that reframed how risk exposure was interpreted.",
        "Delivered actionable recommendations on cross-sell targeting and loyalty tier realignment based on segmented client insights.",
      ],
      stack: ["Python", "Pandas", "SQL", "Power BI", "DAX", "Jupyter Notebook"],
      // Add repositoryUrl and demoUrl once confirmed
      repositoryUrl: undefined,
      demoUrl: undefined,
    },
    {
      slug: "aps-sensors-predictive-diagnostics",
      title: "Config-Driven Predictive Diagnostics Pipeline for APS Sensors",
      track: "AI/ML",
      category: "Machine Learning & MLOps",
      tags: ["Python", "ML", "Docker", "AWS"],
      metrics: ["99.6% accuracy"],
      featured: true,
      order: 1,
      problem:
        "Build a modular predictive maintenance pipeline for high-dimensional, imbalanced Air Pressure System sensor data.",
      result:
        "Achieved 99.6% accuracy on APS failure prediction using cost-sensitive evaluation.",
      work: "Designed and deployed a config-driven sensor failure prediction pipeline.",
      tools: [
        "Python",
        "Pandas",
        "Scikit-Learn",
        "XGBoost",
        "Docker",
        "AWS",
      ],
      links: {
        caseStudy: true,
        github: "[ADD]",
        demo: "[ADD]",
        dashboard: "[ADD]",
        sql: "[ADD]",
        dashboardFile: "[ADD]",
      },
      questions: ["[ADD]"],
      data: {
        source: "[ADD]",
        size: "[ADD]",
        type: "[ADD]",
      },
      process: [
        "Built a modular APS failure prediction pipeline with data cleaning and feature engineering.",
        "Optimized XGBoost with imbalance handling and cost-sensitive evaluation.",
        "Containerized the pipeline with Docker and configured AWS CI/CD deployment.",
      ],
      findings: [
        "Achieved 99.6% accuracy on APS failure prediction using cost-sensitive evaluation.",
      ],
      recommendations: ["[ADD]"],
      shortDescription:
        "Modular, config-driven Air Pressure System (APS) sensor failure prediction pipeline with cost-sensitive XGBoost optimization, Docker containerization, and AWS CI/CD deployment.",
      problemObjective:
        "Build a modular, production-ready predictive maintenance pipeline capable of handling high-dimensional, imbalanced APS sensor data and automating testing and cloud inference.",
      contributionSummary:
        "Designed the modular preprocessing and feature engineering workflow, optimized XGBoost with imbalance handling and cost-sensitive evaluation, and deployed the containerized service to AWS via GitHub Actions.",
      approachDetails: [
        "Built a modular APS failure prediction pipeline incorporating data cleaning, feature engineering, and EDA of high-dimensional sensor data.",
        "Optimized XGBoost using KNN Imputer, RobustScaler, SMOTE-Tomek resampling, and cost-sensitive evaluation.",
        "Containerized the pipeline with Docker and configured GitHub Actions CI/CD for automated testing and deployment on AWS (EC2/S3) and Linux.",
      ],
      evaluationAndOutcome: [
        "Achieved 99.6% accuracy on APS failure prediction using cost-sensitive evaluation.",
        "Automated testing and scalable cloud inference workflow on AWS.",
      ],
      stack: [
        "Python",
        "Scikit-Learn",
        "XGBoost",
        "Docker",
        "AWS (EC2/S3)",
        "GitHub Actions",
        "Linux",
      ],
      // Add repositoryUrl and demoUrl once confirmed
      repositoryUrl: undefined,
      demoUrl: undefined,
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
