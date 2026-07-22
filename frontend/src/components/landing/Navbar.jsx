import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const Navbar = () => {
  // Toggle mobile navigation drawer
  const [mobileMenu, setMobileMenu] = useState(false);

  // Close mobile menu
  const closeMenu = () => setMobileMenu(false);

  //  useEffect for body scroll
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenu]);

  //  Escape key support
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl">
        <div className="max-w-360 mx-auto h-16 px-4 sm:px-6 lg:px-8 xl:px-10 flex items-center justify-between">
          {/*  Logo  */}
          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3"
            onClick={closeMenu}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-lg font-bold shadow-md transition-transform duration-300 group-hover:rotate-6">
              R
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              <span className="text-blue-600">Resume</span>
              <span className="text-slate-900">IQ</span>
            </h2>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex flex-1 justify-center items-center gap-8">
            <a
              href="#features"
              className="font-medium text-slate-600 transition hover:text-blue-600"
            >
              Features
            </a>

            <a
              href="#how-it-works"
              className="font-medium text-slate-600 transition hover:text-blue-600"
            >
              How It Works
            </a>

            <a
              href="#footer"
              className="font-medium text-slate-600 transition hover:text-blue-600"
            >
              Contact
            </a>
          </nav>

          {/*  Desktop Buttons  */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <NavLink
              to="/login"
              onClick={closeMenu}
              className={({ isActive }) =>
                `
                  inline-flex
                  items-center
                  justify-center
                  min-w-[92px]
                  rounded-xl
                  border
                  px-6
                  py-2.5
                  text-sm
                  font-semibold
                  whitespace-nowrap
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "border-blue-200 bg-blue-50 text-blue-700 shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                  }
                `
              }
            >
              Login
            </NavLink>

            <NavLink
              to="/register"
              onClick={closeMenu}
              className={({ isActive }) =>
                `
                  inline-flex
                  items-center
                  justify-center
                  min-w-[100px]
                  rounded-xl
                  border
                  px-6
                  py-2.5
                  text-sm
                  font-semibold
                  whitespace-nowrap
                  transition-all
                  duration-300
                  ${
                    isActive
                      ? "border-blue-200 bg-blue-50 text-blue-700 shadow-sm"
                      : "border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50"
                  }
                `
              }
            >
              Register
            </NavLink>

            <NavLink
              to="/analyzer"
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-xl px-8 py-3 font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-blue-700 text-white"
                    : "bg-blue-600 text-white hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl"
                }`
              }
            >
              Analyze Resume
              <ArrowRight size={18} />
            </NavLink>
          </div>

          {/*  Mobile Menu Button  */}

          <button
            onClick={() => setMobileMenu((previous) => !previous)}
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm hover:bg-slate-50 transition"
            aria-label="Open Menu"
            aria-expanded={mobileMenu}
          >
            <Menu size={22} />
          </button>
        </div>
      </header>

      {/*  Overlay  */}
      <div
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          mobileMenu ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile Navigation Drawer */}
      <aside
        aria-hidden={!mobileMenu}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-xs bg-white shadow-2xl transition-transform duration-300 ease-in-out lg:hidden ${
          mobileMenu ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 h-16">
          <div className="flex items-center gap-3 lg:gap-4 shrink-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold">
              R
            </div>

            <h2 className="text-xl font-bold">
              <span className="text-blue-600">Resume</span>
              <span>IQ</span>
            </h2>
          </div>

          <button
            onClick={closeMenu}
            className="rounded-lg p-2 hover:bg-slate-100 transition"
            aria-label="Close Menu"
            aria-expanded={mobileMenu}
          >
            <X size={24} />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex flex-col px-5 py-7">
          <a
            href="#features"
            onClick={closeMenu}
            className="py-3 text-lg font-medium text-slate-700 transition hover:text-blue-600"
          >
            Features
          </a>

          <a
            href="#how-it-works"
            onClick={closeMenu}
            className="py-3 text-lg font-medium text-slate-700 transition hover:text-blue-600"
          >
            How It Works
          </a>

          <a
            href="#footer"
            onClick={closeMenu}
            className="py-3 text-lg font-medium text-slate-700 transition hover:text-blue-600"
          >
            Contact
          </a>

          <hr className="my-7" />

          <NavLink
            to="/login"
            onClick={closeMenu}
            className={({ isActive }) =>
              `
                inline-flex
                items-center
                justify-center
                rounded-xl
                border
                px-5
                py-2.5
                font-medium
                whitespace-nowrap
                shrink-0
                transition
                ${
                  isActive
                    ? "border-blue-100 bg-blue-50 text-blue-700 shadow-sm"
                    : "border-slate-300 hover:bg-slate-50"
                }
              `
            }
          >
            Login
          </NavLink>

          <NavLink
            to="/register"
            onClick={closeMenu}
            className={({ isActive }) =>
              `
                inline-flex
                items-center
                justify-center
                rounded-xl
                border
                px-5
                py-2.5
                font-medium
                whitespace-nowrap
                shrink-0
                transition
                ${
                  isActive
                    ? "border-blue-100 bg-blue-50 text-blue-700 shadow-sm"
                    : "border-slate-300 hover:bg-slate-50"
                }
              `
            }
          >
            Register
          </NavLink>

          <NavLink
            to="/analyzer"
            onClick={closeMenu}
            className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
          >
            Analyze Resume
            <ArrowRight size={18} />
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
