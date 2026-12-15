export type Project = {
  slug: string;
  title: string;
  repo: string;
  category: string;
  description: string;
  technologies: string[];
  private: boolean;
};

export const projects: Project[] = [
  {
    "slug": "financial-assistant",
    "title": "Financial Assistant",
    "repo": "financial_assistant",
    "category": "AI & LLM",
    "description": "Query financial data using a local language model.",
    "technologies": [
      "Python",
      "Ollama",
      "SQLite",
      "Streamlit"
    ],
    "private": false
  },
  {
    "slug": "dbtwin",
    "title": "DBTwin",
    "repo": "dbtwin",
    "category": "Data Engineering",
    "description": "Compare CSV exports and detect missing records, duplicates and changes.",
    "technologies": [
      "Python",
      "CSV"
    ],
    "private": false
  },
  {
    "slug": "data-migration",
    "title": "Data Migration",
    "repo": "data_migration",
    "category": "Data Engineering",
    "description": "Simulate client data migration from MySQL to PostgreSQL.",
    "technologies": [
      "Python",
      "MySQL",
      "PostgreSQL"
    ],
    "private": false
  },
  {
    "slug": "name-machine",
    "title": "Name Machine",
    "repo": "Name-Machine",
    "category": "Data Engineering",
    "description": "Explore the evolution of French first names through interactive analytics.",
    "technologies": [
      "Python",
      "Parquet",
      "Dash"
    ],
    "private": false
  },
  {
    "slug": "nattu",
    "title": "Nattu",
    "repo": "Nattu",
    "category": "Software Engineering",
    "description": "Python project.",
    "technologies": [
      "Python"
    ],
    "private": false
  },
  {
    "slug": "digital-project-management",
    "title": "Digital Project Management",
    "repo": "digital-project-management",
    "category": "Software Engineering",
    "description": "Digital project management.",
    "technologies": [
      "Python"
    ],
    "private": false
  },
  {
    "slug": "footdata",
    "title": "FootData",
    "repo": "footdata",
    "category": "Data & Analytics",
    "description": "Private Python project.",
    "technologies": [
      "Python"
    ],
    "private": true
  },
  {
    "slug": "data-visualization-project",
    "title": "Data Visualization Project",
    "repo": "Data-Visualization-Project",
    "category": "Data Visualization",
    "description": "Interactive dashboard developed with R Shiny.",
    "technologies": [
      "R",
      "Shiny"
    ],
    "private": false
  },
  {
    "slug": "rh-shinyproject",
    "title": "RH Shiny Project",
    "repo": "RH_ShinyProject",
    "category": "Data Visualization",
    "description": "R Shiny application developed as part of a course.",
    "technologies": [
      "R",
      "Shiny"
    ],
    "private": false
  }
];

export function filterProjects(category: string) {
  return projects.filter(project => category === "All" || project.category === category);
}
