export const portfolioData = {
  hero: {
    name: "Puram Naga Kanthi Alekhya",
    titles: ["AI & ML Undergraduate", "Frontend Developer", "Full Stack Developer"],
    description: "Building responsive web applications and RESTful APIs with a strong foundation in modern web technologies and artificial intelligence.",
    ctaText: "View My Work",
  },
  about: {
    bio: "I am an AI and ML undergraduate with experience in frontend and backend web development. Skilled in JavaScript, Node.js, and SQL, I have hands-on experience building web applications and REST APIs. I have a strong foundation in data structures, problem-solving, and responsive UI design, always eager to learn and tackle new challenges.",
    avatarUrl: "/alekhya_avatar.png",
    education: [
      {
        institution: "Aditya Engineering College",
        degree: "B.Tech in Artificial Intelligence and Machine Learning",
        duration: "2023 - 2027",
        score: "CGPA: 8.69",
      },
      {
        institution: "Aditya Junior College",
        degree: "Intermediate Education",
        duration: "2021 - 2023",
        score: "GPA: 9.67",
      },
    ],
  },
  skills: [
    { category: "Web", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express.js", "REST APIs"] },
    { category: "Languages", items: ["C", "Java", "Python"] },
    { category: "Databases", items: ["SQL", "PostgreSQL"] },
    { category: "Tools", items: ["Docker", "Postman", "Git", "Figma"] },
  ],
  projects: [
    {
      title: "Payment Gateway System",
      description: "Built a payment gateway supporting UPI and card transactions with secure REST APIs. Containerized using Docker for consistent deployment.",
      tech: ["Node.js", "Express", "PostgreSQL", "React", "Docker"],
      github: "https://github.com/alekhya178/payment-gateway",
      live: null,
    },
    {
      title: "Hustle Hub",
      description: "Developed a service-based web interface with multiple structured pages including Dashboard and Job Posting. Optimized for responsiveness.",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/alekhya178/Hustle-Hub",
      live: "https://hustlehub-demo.vercel.app/", // Placeholder
    },
    {
      title: "Robotics Workshop Projects",
      description: "Designed and built a 4-wheeler mini robot and edge-following robot using embedded systems concepts. Participated in World Robotics Championship (Maze Solving).",
      tech: ["Embedded Systems", "C", "Algorithms"],
      github: "https://github.com/alekhya178",
      live: null,
    },
  ],
  experience: [
    {
      role: "Frontend Development Intern",
      company: "Technical Hub Pvt Ltd",
      duration: "May 2025 - June 2025",
      points: [
        "Created responsive UI components using HTML, CSS, and JavaScript.",
        "Optimized client-side logic, boosting performance by 20%.",
        "Developed reusable UI components, reducing development time.",
      ],
    },
  ],
  contact: {
    email: "alekhyapuram24@gmail.com",
    phone: "6302024298",
    github: "https://github.com/alekhya178",
    linkedin: "https://linkedin.com/in/",
  },
};
