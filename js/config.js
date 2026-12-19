/* ============================================================
   ░░  CONFIGURATION — EDIT ALL SITE CONTENT HERE  ░░
   ============================================================ */
const CONFIG = {

  name:      "Karthikesan G",
  nameShort: "K.",
  tagline:   "Building data systems that actually scale — pipelines, automation, and cloud infrastructure.",
  available: true,

  roles: [
    "Data Engineer",
    "Python Developer",
    "ETL Specialist",
    "Web Scraping Engineer",
    "Pipeline Architect",
  ],

  stack: ["Python","Perl","SQL","Apache Airflow","PySpark","Docker","Kubernetes","Snowflake"],

  linkedin: "https://linkedin.com/in/karthikesan-g/",
  github:   "https://github.com/Karthikesan-G",
  email:    "karthikesan.in@gmail.com",
  phone:    "+91 7708243662",
  cvPath:   "https://docs.google.com/document/export?format=pdf&tab=t.0&id=1Py8e_ksGdT5EMa4VYdFSLMq1ckb7ooF5htqSbmhQR0k",

  formspreeId: "xjgjzqzl",

  defaultTheme: "light",

  stats: [
    { number:0,  suffix:"",   label:"Years Experience",      decimals:1 },
    { number:40, suffix:"%+", label:"Avg. Performance Gains",decimals:0 },
    { number:3,  suffix:"×",  label:"GEM Award Winner",      decimals:0 },
    { number:20, suffix:"+",  label:"Projects Delivered",    decimals:0 },
  ],

  /* — Orbiting logos around terminal (files live in /logos) — */
  orbitLogos: [
    { name:"python.svg",    label:"Python"    },
    { name:"aws.svg",       label:"AWS"       },
    { name:"docker.svg",    label:"Docker"    },
    { name:"spark.svg",     label:"Spark"     },
    { name:"scrapy.svg",  label:"Scrapy"  },
    { name:"airflow.svg",   label:"Airflow"   },
    { name:"perl.svg",      label:"Perl"       },
    { name:"kubernetes.svg",      label:"Kubernetes"       },
    { name:"fastapi.svg",      label:"FastAPI"       },
    { name:"django.svg",      label:"Django"       },
    { name:"sql.svg",      label:"SQL"       },
    { name:"pandas.svg",      label:"Pandas"       },
    { name:"azure.svg",      label:"Azure"       },
  ],

  terminal: [
    { type:"cmd",    text:"whoami" },
    { type:"accent", text:"karthikesan — software engineer" },
    { type:"gap" },
    { type:"cmd",    text:"cat skills.txt" },
    { type:"out",    text:"Python · Airflow · PySpark · AWS" },
    { type:"out",    text:"Snowflake · Docker · dbt · SQL" },
    { type:"out",    text:"Selenium · Scrapy · Playwright" },
    { type:"gap" },
    { type:"cmd",    text:"git log --oneline" },
    { type:"out",    text:"a3f92b1  migrated perl → airflow  [−40% exec time]" },
    { type:"out",    text:"c81d004  mca pipeline  [millions of records/day]" },
    { type:"out",    text:"7f0e3a2  apollo scraper  [ip rotation + async]" },
    { type:"out",    text:"2bc19f8  ons pricing etl  [zero manual ops]" },
    { type:"gap" },
    { type:"cmd",    text:"awards --list" },
    { type:"accent", text:"GEM Award  ×3  [2022, 2023, 2024]" },
    { type:"gap" },
    { type:"cmd",    text:"status --check" },
    { type:"accent", text:"● open to work    TRUE" },
    { type:"out",    text:"● location        India (remote ok)" },
    { type:"out",    text:"● response time   fast" },
    { type:"gap"},
    { type:"cmd",    text:"clear" },
  ],

  experience: [
    {
      company:  "Merit Data and Technology",
      role:     "Data Engineer",
      date:     "Sep 2026 — Present",
      date_val: "02/09/2026 — Present",
      location: "Chennai · Remote",
      bullets: [
          "Built <b>Python ETL pipelines</b> using Scrapy to extract, transform, and load data into MySQL.",
          "Automated large-scale data collection using <b>Scrapy spiders</b> for reliable data delivery.",
          "Orchestrated scheduled workflows using <b>Apache Airflow</b> and <b>Temporal</b>, managing dependencies and failure recovery.",
          "Optimised extraction workflows and implemented <b>logging and error handling</b> to improve efficiency and pipeline reliability."
      ],
      milestones: [
        { year:"2026", label:"Joined Merit",        type:"join" },
      ]
    },
    {
      company:  "Nuware Systems LLP",
      client:   "Client: Alliance Bernstein",
      role:     "Software Engineer",
      date:     "Sep 2025 — Aug 2026",
      date_val: "08/09/2025 — 28/08/2026",
      location: "Bengaluru · Hybrid",
      bullets: [
        "Migrated <b>50K+ legacy Perl jobs</b> to Python-based <b>Apache Airflow DAGs</b>, modernising job orchestration and dependencies.",
        "Deployed and scaled <b>Airflow on Kubernetes (AKS)</b> using <b>Helm</b> across development and production environments.",
        "Built <b>CI/CD workflows</b> to automate deployments and manage version-controlled DAGs and platform configurations.",
        "Configured and optimised Airflow for <b>large-scale production workloads</b>, with monitoring, secrets, and reliability controls.",
        "Troubleshot <b>production failures</b> across Airflow and Kubernetes, resolving DAG, pod, and deployment issues."
      ],
      milestones: [
        { year:"2025", label:"Joined Nuware",        type:"join" },
      ]
    },
    {
      company:  "Sybrant Technologies Pvt. Ltd.",
      client:   "",
      role:     "Senior Software Engineer",
      date:     "Oct 2024 — May 2025",
      date_val: "21/10/2024 — 21/05/2025",
      location: "Chennai · Onsite",
      bullets: [
        "Built Python pipelines automating data collection across millions of records daily — <b>70% productivity boost</b>.",
        "Designed backend systems with minimal downtime and high data integrity at scale.",
        "Implemented IP rotation, session management, and headless browsing for complex extraction tasks.",
      ],
      milestones: [
        { year:"2024", label:"Joined as Senior SWE", type:"join" },
      ]
    },
    {
      company:  "Mobius Knowledge Services",
      client:   "",
      role:     "Trainee → Senior Software Engineer",
      date:     "Mar 2022 — Oct 2024",
      date_val: "18/03/2022 — 18/10/2024",
      location: "Chennai · Hybrid",
      bullets: [
        "Delivered <b>100% accuracy</b> across automated data collection pipelines for 15+ diverse client projects.",
        "Engineered end-to-end ETL processes — cleaning, transforming, and loading for analysis-ready datasets.",
        "Optimised workflows, <b>reducing runtime by 30%</b> through code restructuring.",
        "Received the <b>GEM Award</b> (Going the Extra Mile) in 2022, 2023, and 2024.",
      ],
      milestones: [
        { year:"2024", label:"Promoted → Senior", type:"promo" },
        { year:"2023", label:"Promoted → SWE",    type:"promo" },
        { year:"2022", label:"Joined as Trainee", type:"join"  },
      ]
    },
  ],

  projects: [
    {
      num:"001", name:"GTI – PCS Migration",
      desc:"Migrated Alliance Bernstein's Production Control System from Perl batch jobs to Python + Airflow DAGs. Redesigned orchestration for better monitoring, failure recovery, and a 40% cut in execution time.",
      tags:["Python","Apache Airflow","Docker","CI/CD","Perl"],
      type:"company",
    },
    {
      num:"002", name:"MCA Data Pipeline",
      desc:"Automated large-scale extraction from the Ministry of Corporate Affairs portal with robust error handling and structured storage for millions of records.",
      tags:["Python","Scrapy","Requests","Captcha Solving","Tesseract OCR","MongoDB","Selenium","ETL"],
      type:"company",
    },
    {
      num:"003",
      name:"SOS – US Secretary of State Data Scraper",
      desc:"Built a scalable scraping system to extract millions of business records from US Secretary of State websites using IP rotation, CAPTCHA handling, and async processing with robust retry and rate limiting.",
      tags:["Python","Perl","Playwright","Captcha Solving","Proxy Rotation","Selenium","Multithreading"],
      type:"company",
    },
    {
      num:"004", name:"ONS Consumer Pricing",
      desc:"Automated price extraction and ETL pipeline for UK consumer pricing data. Full pipeline monitoring, scheduling, and alerting with zero manual intervention.",
      tags:["Python","Perl","BeautifulSoup","Pandas","MySQL","Airflow","Asyncio"],
      type:"company",
    },
    {
      num:"005",
      name:"Logistics Data Platform",
      desc:"Designed and orchestrated a scalable ELT pipeline using Airflow, dbt, and Snowflake. Implemented star schema, SCD2 models, incremental processing, and data quality tests for reliable analytics.",
      tags:["Python","Airflow","dbt","Snowflake","SQL","Data Engineering","Draw.io"],
      link:"https://github.com/Karthikesan-G/logistics-dbt-elt",
      type:"personal",
    },
    {
      num:"006",
      name:"Restaurant ETL Data Pipeline",
      desc:"Built a distributed ETL pipeline processing large-scale restaurant data using PySpark. Integrated AWS S3, Glue, Athena, and Snowflake with Airflow orchestration for scalable analytics.",
      tags:["Python","PySpark","AWS","S3","Glue","Athena","Airflow","Snowflake","Docker"],
      link:"https://github.com/Karthikesan-G/restaurant-etl-pipeline",
      type:"personal",
    },
    // {
    //   num:"007",
    //   name:"Smart Job Matching System (Scraper + NLP)",
    //   desc:"Developed a job scraping and ranking system using Selenium and BeautifulSoup. Applied TF-IDF vectorization to match job descriptions with custom keywords and generate relevance scores.",
    //   tags:["Python","Selenium","BeautifulSoup","NLP","TF-IDF"],
    // }
  ],

  skills: [
    { group:"Languages",             items:["Python","SQL","Perl"] },
    { group:"Data Engineering",      items:["PySpark","Pandas","NumPy","Apache Airflow", "Temporal", "Snowflake","Databricks","dbt"] },
    { group:"Cloud & Infra",         items:["AWS","S3","EC2","Lambda","Glue","Athena", "Azure DevOps","Docker","Kubernetes","Helm"] },
    { group:"Scraping & Automation", items:["BeautifulSoup","Scrapy","Selenium","Playwright","Requests","lxml","Tesseract OCR","PyAutoGUI","UiPath"] },
    { group:"Databases",             items:["MySQL","MS SQL Server","MongoDB","Aqua Data Studio"] },
    { group:"Frameworks & Tools",    items:["Django","FastAPI","Git/GitHub","CI/CD Pipelines","Linux/Unix","Jira/Confluence"] },
  ],

  certifications: [
    { name:"Data Analysis with Python",        issuer:"IBM · Coursera",  link:"https://coursera.org/verify/6EJD4EW9GABA" },
    { name:"Django Web Framework",             issuer:"Meta · Coursera", link:"https://coursera.org/verify/FUELN32SFQO7" },
    { name:"Apache Airflow Fundamentals",      issuer:"Astronomer",      link:"" },
    { name:"DAG Authoring for Apache Airflow", issuer:"Astronomer",      link:"" },
  ],
};

/* Total experience in years, computed from each job's date_val */
function calcYears(exp) {
  let ms = 0;
  exp.forEach(j => {
    const [s,e] = j.date_val.split('—').map(x=>x.trim());
    const [sd,sm,sy] = s.split('/').map(Number);
    const start = new Date(sy,sm-1,sd);
    const end = e.toLowerCase()==='present' ? new Date() : (()=>{ const [ed,em,ey]=e.split('/').map(Number); return new Date(ey,em-1,ed); })();
    ms += end - start;
  });
  return parseFloat((ms/(1000*60*60*24*365.25)).toFixed(1));
}
const TOTAL_EXPERIENCE = calcYears(CONFIG.experience);
CONFIG.stats[0].number = TOTAL_EXPERIENCE;
