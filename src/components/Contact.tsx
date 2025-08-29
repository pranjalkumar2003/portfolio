const Contact = () => {
  return (
    <section id="contact" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>

      <p className="text-lg text-gray-700 dark:text-gray-300 mb-4">
        Feel free to reach out if you'd like to collaborate, have a question, or
        just want to connect!
      </p>

      <ul className="space-y-3 text-gray-700 dark:text-gray-300 text-lg">
        <li>
          📧 Email:{" "}
          <a
            href="mailto:pranjalkumarsingh@gmail.com"
            className="text-blue-500 hover:underline"
          >
            pranjalkumarsingh4@gmail.com
          </a>
        </li>
        <li>
          💼 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/pranjal-kumar-singh-92aa131bb/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            linkedin.com/in/pranjal-kumar-singh
          </a>
        </li>
        <li>
          💻 GitHub:{" "}
          <a
            href="https://github.com/pranjalkumar2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            github.com/pranjalkumar2003
          </a>
        </li>
      </ul>
    </section>
  );
};

export default Contact;
