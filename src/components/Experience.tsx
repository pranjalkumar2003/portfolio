const experiences = [
  {
    role: "Software Engineer",
    company: "Castler",
    duration: "June 2024 – Present",
    moneyEscrow: [
      "Developed enterprise-wide error code mapping for RBL Bank & IDFC Bank integrations, improving transaction transparency and user experience",
      "Automated front-end and back-end testing pipelines with Selenium and Cucumber, reducing QA cycle time by 40%",
    ],
    softwareEscrow: [
      "Modernized front-end UI using React.js, with a VS Code–style file tree for deposited code and light/dark theme toggles.",
      "Built multi-branch and multi-repository support for the Software Escrow platform, integrating GitHub, GitLab, Bitbucket, SFTP, and manual uploads.",
      "Developed the offline escrow module ('Physical Vault'), enabling secure management of physical code and assets outside online repositories.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Experience</h2>
      {experiences.map((exp, idx) => (
        <div key={idx} className="mb-6">
          <h3 className="text-2xl font-semibold">
            {exp.role} | {exp.company}
          </h3>
          <span className="text-gray-500 dark:text-gray-400">{exp.duration}</span>

          {/* Money Escrow */}
          <div className="mt-4">
            <h4 className="font-medium text-lg">Money Escrow</h4>
            <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
              {exp.moneyEscrow.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>

          {/* Software Escrow */}
          <div className="mt-4">
            <h4 className="font-medium text-lg">Software Escrow</h4>
            <ul className="list-disc list-inside mt-2 text-gray-700 dark:text-gray-300">
              {exp.softwareEscrow.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Experience;
