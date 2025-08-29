import { MoonIcon, SunIcon } from "@radix-ui/react-icons";

const Navbar = ({ theme, setTheme }) => {
  return (
    <nav className="fixed w-full bg-white dark:bg-gray-800 shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        <div className="font-bold text-xl">Pranjal Kumar Singh</div>
        <div className="space-x-4 flex items-center gap-2">
          <a href="#about" className="hover:text-blue-500">
            About
          </a>
          <a href="#experience" className="hover:text-blue-500">
            Experience
          </a>
          <a href="#projects" className="hover:text-blue-500">
            Projects
          </a>
          <a href="#skills" className="hover:text-blue-500">
            Skills
          </a>
          <a href="#contact" className="hover:text-blue-500">
            Contact
          </a>
          <button
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700"
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
