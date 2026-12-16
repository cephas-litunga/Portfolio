export type Project = {
  title: string;
  description: string;
  tags: string[];
  poster?: string; // path under /public, e.g. "/posters/inventory.png"
  liveUrl?: string; // shows "Live demo →"
  repoUrl?: string; // shows "Source"
  comingSoon?: boolean; // shows "Coming soon" when no links exist
};

export const projects: Project[] = [
  {
    title: "Inventory Management System",
    description:
      "Built for a family hardware shop and used daily by its owner and staff. Role-based access, sales and stock tracking, PDF invoices and a public parts catalogue. Deployed on PythonAnywhere.",
    tags: ["Django", "Python", "PythonAnywhere"],
    poster: "/posters/inventory.png",
    liveUrl: "https://devniza.pythonanywhere.com/catalogue",
    // no repoUrl: client work, code stays private
  },
  {
    title: "Student Management System",
    description:
      "Student records and results system modelled on a university portal. Started as a C++ console app, rebuilt as a Django web app with role-based login, course registration, results entry and progression rules.",
    tags: ["Django", "Python", "SQLite", "C++"],
    poster: "/posters/student.png",
    liveUrl: "https://cephassms.pythonanywhere.com",
    repoUrl: "https://github.com/cephas-litunga/Student-Management-System",
  },
  {
    title: "Smart Emergency Response Center OS Simulator",
    description:
      "Desktop simulator of an emergency response center operating system, built by a team of four in C with GTK. Covers process scheduling, memory management, deadlock handling and file management.",
    tags: ["C", "GTK", "Linux"],
    poster: "/posters/simulator.png",
    // repoUrl: "https://github.com/cephas-litunga/<repo-name>", // add when public
  },
];