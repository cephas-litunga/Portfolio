export type Project = {
  title: string;
  description: string;
  tags: string[];
  poster?: string;        // path under /public, e.g. "/posters/inventory.png"
  liveUrl?: string;       // shows "Visit" button
  comingSoon?: boolean;   // shows disabled "Coming soon"
  // no repo links — all repos private
};

export const projects: Project[] = [
  {
    title: "Inventory Management System",
    description:
      "Inventory system built for and used by a real client — deployed and running on PythonAnywhere.",
    tags: ["Django", "Python", "PythonAnywhere"],
    poster: "/posters/inventory.png",
    liveUrl: "https://devniza.pythonanywhere.com/catalogue", // ← replace
  },
  {
    title: "Student Management System",
    description:
      "Student records system — evolved from a C++ console app into a Django web app.",
    tags: ["Django", "Python", "C++"],
    poster: "/posters/student.png",
    liveUrl: "https://cephassms.pythonanywhere.com", // ← replace with today's deploy
  },
  {
    title: "Smart Emergency Response Center OS Simulator",
    description:
      "Desktop simulator of an emergency response center operating system — group project, built in C with GTK.",
    tags: ["C", "GTK", "Linux"],
    poster: "/posters/simulator.png",
    // no liveUrl, no comingSoon → renders poster + text only
  },
];