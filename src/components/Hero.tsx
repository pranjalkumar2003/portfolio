import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="hero"
      className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-900 dark:to-gray-800"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-6xl font-extrabold mb-4"
      >
        Hi, I'm <span className="text-blue-500">Pranjal</span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-lg md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl mb-6"
      >
        A passionate Software Engineer with 1+ years of experience in{" "}
        <span className="font-semibold text-blue-500">Full Stack Development</span>, 
        building secure and scalable applications.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex gap-4 mb-8"
      >
        <a
          href="#contact"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow hover:shadow-lg hover:bg-blue-600 transition"
        >
          Hire Me
        </a>
        <a
          href="/resume.pdf"
          download
          className="bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white px-6 py-3 rounded-lg shadow hover:shadow-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          Download Resume
        </a>
      </motion.div>

      {/* Social Icons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="flex gap-6 text-2xl text-gray-600 dark:text-gray-400"
      >
        <a href="https://github.com/pranjal" target="_blank" className="hover:text-blue-500 transition">
          <FaGithub />
        </a>
        <a href="https://linkedin.com/in/pranjal" target="_blank" className="hover:text-blue-500 transition">
          <FaLinkedin />
        </a>
        <a href="https://twitter.com/pranjal" target="_blank" className="hover:text-blue-500 transition">
          <FaTwitter />
        </a>
      </motion.div>
    </section>
  );
};

export default Hero;
