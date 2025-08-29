const About = () => {
  return (
    <section id="about" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">About Me</h2>

      {/* Concise experience + tech stack */}
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        I am a Software Engineer with 1+ years of experience, specializing in full-stack development. 
        I build scalable, efficient, and user-friendly applications using <strong>React, Node.js, Express.js, MongoDB, and PostgreSQL</strong>.
      </p>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Currently at <strong>Castler</strong>, I contribute to fintech solutions that enhance security, improve user experience, and optimize performance.
      </p>

      {/* Professional and personal touch */}
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        I’m passionate about <strong>UI/UX design, automation, and creating impactful software</strong>. 
        I take pride in delivering solutions that are not only functional but also intuitive and engaging for users.
      </p>
      <p className="text-gray-700 dark:text-gray-300 mb-4">
        Outside of work, I love exploring new technologies, refining my backend skills, and tackling challenging coding problems to continuously grow as a developer.
      </p>

      {/* Call-to-action */}
      <p className="text-gray-700 dark:text-gray-300 font-semibold">
        Let’s build something amazing together!
      </p>
    </section>
  );
};

export default About;
