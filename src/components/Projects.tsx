const projects = [
  {
    title: "Weather Application",
    description:
      "A dynamic weather site using React, showing real-time temperature, humidity, wind speed, and an integrated live clock.",
    tech: "React, JavaScript, Node.js, CSS",
    github: "https://github.com/pranjalkumar2003/myweather",
    demo: "https://myweather-017.netlify.app/",
    image: "/projects/project1.png", // put the actual image in public/projects/
  },
  {
    title: "Movies Now",
    description:
      "A movie browsing app using the MovieDB API to fetch movies by genre like Action, Romance, etc., with real-time display.",
    tech: "React, JavaScript, Node.js, CSS",
    github: "https://github.com/pranjalkumar2003/movies-now",
    demo: "https://movies-now-017.netlify.app/",
    image: "/projects/project2.png",
  },
  {
    title: "Chat App",
    description:
      "Real-time chat app using MERN + Socket.io for messaging and live presence.",
    tech: "MongoDB, Express, React, Node.js, Tailwind, Socket.io, JWT",
    github: "https://github.com/pranjalkumar2003/chat-app",
    demo: "https://chat-app-fw2a.onrender.com/",
    image: "/projects/project3.png",
  },
  {
    title: "App Github",
    description:
      "A MERN app with GitHub authentication using Passport.js, styled with TailwindCSS.",
    tech: "MongoDB, Express, React, Node.js, Tailwind, Passport.js",
    github: "https://github.com/pranjalkumar2003/Github-App",
    demo: "https://app-github.onrender.com/",
    image: "/projects/project4.png",
  },
  {
    title: "Livie Estate",
    description:
      "Real estate app with secure auth using JWT, Firebase, and Google OAuth.",
    tech: "MongoDB, Express, React, Node.js, Redux, Firebase, Tailwind, JWT",
    github: "https://github.com/pranjalkumar2003/livie-estate",
    demo: "https://livie-estate.onrender.com/",
    image: "/projects/project5.png",
  },
];



const Projects = () => {
  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, idx) => (
          <div
            key={idx}
            className="border dark:border-gray-700 p-4 rounded hover:shadow-lg transition"
          >
            {p.image && (
              <img
                src={p.image}
                alt={p.title}
                className="mb-4 w-full h-48 object-cover rounded"
              />
            )}
            <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              {p.description}
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-2">
              Tech: {p.tech}
            </p>
            <div className="space-x-4">
              <a
                href={p.github}
                className="text-blue-500 hover:underline"
                target="_blank"
              >
                GitHub
              </a>
              <a
                href={p.demo}
                className="text-blue-500 hover:underline"
                target="_blank"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};



export default Projects;
