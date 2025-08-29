const skills = {
  "Frontend": ["React", "Next.js", "TailwindCSS", "JavaScript", "TypeScript"],
  "Backend": ["Node.js", "Express"],
  "Databases": ["PostgreSQL", "MongoDB"],
  "DevOps & Tools": ["Docker", "AWS", "Git"]
};

const Skills = () => {
  return (
    <section id="skills" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Skills</h2>
      {Object.entries(skills).map(([category, items], idx) => (
        <div key={idx} className="mb-6">
          <h3 className="text-2xl font-semibold mb-2">{category}</h3>
          <div className="flex flex-wrap gap-4">
            {items.map((s, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-full"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
