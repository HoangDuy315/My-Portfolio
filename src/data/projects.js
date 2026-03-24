export const projects = [
  {
    id: 1,
    title: "License Management",
    description:
      "Developed a Power BI dashboard to monitor software license usage, allocation, and expiration, helping optimize IT asset costs and improve compliance monitoring. Analyzed license consumption to optimize costs and ensure compliance.",
    image: "/projects/project1.png",
    category: "Data Visualization",
    technologies: ["Python", "Alteryx", "Power BI", "SQL"],
    metrics: "Optimized IT asset costs",
    demoUrl: "",
    githubUrl: "",
  },
  {
    id: 2,
    title: "Procurement Insight Report",
    description:
      "Built automated data pipelines using Microsoft Fabric to process procurement data. Developed a dashboard to monitor procurement activities and supplier performance. Analyzed purchase orders, costs, and delivery status.",
    image: "/projects/project2.png",
    category: "Data Engineering",
    technologies: ["SQL", "Python", "Power BI", "Fabric", "PySpark"],
    metrics: "Automated procurement analytics",
    demoUrl: "",
    githubUrl: "",
  },
  {
    id: 3,
    title: "Net Zero Data Pipeline",
    description:
      "Designed and implemented an end-to-end data pipeline using Fabric Dataflow Gen2 and PySpark to ingest, transform, and store sustainability data into Lakehouse and Warehouse. Implemented ETL processes to ensure data quality, consistency, and reliability.",
    image: "/projects/project3.png",
    category: "Data Engineering",
    technologies: [
      "Python",
      "Alteryx",
      "Excel",
      "Power BI",
      "Fabric",
      "Airflow",
    ],
    metrics: "End-to-end sustainability tracking",
    demoUrl: "",
    githubUrl: "",
  },
  {
    id: 4,
    title: "ServiceDesk Enhancement",
    description:
      "Built automation data pipeline with Fabric. Applied NLP techniques (NLTK, TF-IDF, Scikit-learn) to classify service categories and evaluate ticket quality. Developed an interactive dashboard to track IT Service Desk performance.",
    image: "/projects/project4.png",
    category: "Data Science",
    technologies: ["ServiceNow", "Alteryx", "Power BI", "Fabric", "Airflow"],
    metrics: "NLP-powered ticket classification",
    demoUrl: "",
    githubUrl: "",
  },
];

export const categories = [
  "All",
  "Data Visualization",
  "Data Engineering",
  "Data Science",
];