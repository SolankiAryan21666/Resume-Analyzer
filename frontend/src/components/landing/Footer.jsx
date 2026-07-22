import { Link } from "react-router-dom";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="border-t border-slate-800 bg-slate-950 pt-20 pb-8 text-slate-300"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid gap-12 sm:gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}

          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-3 text-3xl font-extrabold tracking-tight"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-lg font-bold text-white shadow-lg transition-transform duration-300 group-hover:rotate-6">
                R
              </div>

              <div>
                <span className="text-blue-500">Resume</span>
                <span className="text-white">IQ</span>
              </div>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">
              ResumeIQ helps job seekers improve their resumes, compare them
              with Job Descriptions and increase their chances of getting
              shortlisted.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Quick Links</h3>

            <ul className="space-y-3">
              <li>
                <a
                  href="#features"
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Features
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  How It Works
                </a>
              </li>

              <li>
                <Link
                  to="/login"
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Login
                </Link>
              </li>

              <li>
                <Link
                  to="/register"
                  className="text-sm text-slate-400 hover:text-blue-400 transition-colors duration-300"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Built With</h3>

            <div className="grid grid-cols-2 gap-3">
              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                React.js
              </span>

              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                Node.js
              </span>

              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                Express.js
              </span>

              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                MongoDB
              </span>

              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                JWT
              </span>

              <span className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-center text-sm font-medium transition-colors duration-300 hover:border-blue-500 hover:text-white">
                Tailwind CSS
              </span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Contact</h3>

            <p className="text-sm text-slate-400 uppercase tracking-wide">
              Email
            </p>

            <div className="mt-4 flex items-start gap-3">
              <Mail size={18} />
              <span className="break-all text-sm font-medium text-slate-300">
                solanki.aryan210606@gmail.com
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <a
                href="https://github.com/SolankiAryan21666"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                border-slate-700
                bg-slate-900
                  px-4
                  py-3
                  font-medium
                  transition-all
                  duration-300
                  hover:-translate-y-1
                hover:border-blue-500
                hover:bg-blue-600
                hover:text-white
                "
              >
                <div className="flex items-center gap-2 justify-center">
                  <Github size={18} />
                  GitHub
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/solanki-aryan2166"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  rounded-xl
                  border
                  border-slate-700
                  px-4
                  py-2.5
                  hover:bg-blue-600
                  hover:border-blue-600
                  transition-all
                  duration-300
                "
              >
                <div className="flex items-center gap-2 justify-center">
                  <Linkedin size={18} />
                  LinkedIn
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="my-12 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />

        <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
          <p className="text-sm text-slate-400">
            © 2026 ResumeIQ. All Rights Reserved.
          </p>

          <p className="text-xs text-slate-500 text-center md:text-right">
            Built with React • Node.js • Express • MongoDB
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
