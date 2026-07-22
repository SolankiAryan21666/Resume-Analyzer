import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// Landing page hero section
const Hero = () => {
  const statCard =
    "rounded-2xl border border-slate-200 bg-white px-3 sm:px-6 py-5 sm:py-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl";

  // Common card style for resume preview sections
  const infoCard =
    "rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm";

  const skillBadge =
    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-300";

  // Missing skill badge style
  const missingSkillBadge = `${skillBadge} bg-red-100 text-red-700 hover:bg-red-600 hover:text-white`;

  // Common button alignment
  const heroButton =
    "inline-flex items-center justify-center rounded-xl px-8 py-3.5 font-semibold transition-all duration-300";

  // Statistics number style
  const statValue = "text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600";

  // Statistics label style
  const statLabel = "mt-2 text-xs sm:text-sm text-gray-500";

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-14 lg:py-16 xl:py-20">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-14 xl:gap-20 items-center">
        {/* Hero Content */}

        <div>
          <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
            AI Powered Resume Analyzer
          </span>

          <h1 className="mt-6 max-w-2xl text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-[-0.03em] text-gray-900">
            Land More Interviews with a
            <span className="text-blue-600"> Smarter Resume</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
            Upload your resume, compare it with any Job Description, identify
            missing skills, calculate ATS compatibility and receive personalized
            suggestions to improve your chances of getting shortlisted.
          </p>

          {/* Call-to-action buttons */}

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <NavLink
              aria-label="Analyze Resume"
              to="/analyzer"
              className={`${heroButton} gap-2 bg-blue-600 text-white shadow-lg hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl`}
            >
              Analyze Resume
              <ArrowRight size={18} />
            </NavLink>

            <NavLink
              aria-label="Get Started"
              to="/register"
              className={`${heroButton} border border-slate-300 bg-white text-slate-700 hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600`}
            >
              Get Started
            </NavLink>
          </div>

          {/* Quick highlights */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 mt-10 max-w-xl">
            <div className={statCard}>
              <h2 className={statValue}>100+</h2>

              <p className={statLabel}>Skills</p>
            </div>

            <div className={statCard}>
              <h2 className={statValue}>ATS</h2>

              <p className={statLabel}>Match Score</p>
            </div>

            <div className={statCard}>
              <h2 className={statValue}>Instant</h2>

              <p className={statLabel}>Feedback</p>
            </div>
          </div>
        </div>

        {/* Resume Preview Card */}

        <div className="max-w-xl mx-auto w-full">
          <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 lg:p-8 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                  Resume Analysis
                </h2>

                <p className="mt-1 text-sm text-slate-500">Analysis Complete</p>
              </div>

              <div className="self-start rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700 border border-green-200">
                ATS 87%
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className={infoCard}>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Candidate
                </h3>

                <p className="mt-2 text-lg font-semibold text-slate-900">
                  John Doe
                </p>

                <p className="text-sm text-slate-500">Full Stack Developer</p>
              </div>

              <div className={infoCard}>
                <h3 className="font-semibold mb-3">Skills Found</h3>

                <div className="flex flex-wrap gap-2">
                  <span
                    className={`${skillBadge} bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white`}
                  >
                    React
                  </span>

                  <span
                    className={`${skillBadge} bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white`}
                  >
                    Node.js
                  </span>

                  <span
                    className={`${skillBadge} bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white`}
                  >
                    Express
                  </span>

                  <span
                    className={`${skillBadge} bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white`}
                  >
                    MongoDB
                  </span>

                  <span
                    className={`${skillBadge} bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white`}
                  >
                    REST API
                  </span>
                </div>
              </div>

              <div className={infoCard}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">Resume Match</span>

                  <span className="text-blue-600 font-bold">87%</span>
                </div>

                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-1000"
                    style={{ width: "87%" }}
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-red-100 bg-red-50 p-5 shadow-sm">
                <h3 className="font-semibold text-red-700">Missing Skills</h3>

                <div className="flex flex-wrap gap-2 mt-4">
                  <span className={missingSkillBadge}>Docker</span>

                  <span className={missingSkillBadge}>AWS</span>

                  <span className={missingSkillBadge}>Redis</span>
                </div>
              </div>

              <div className="rounded-2xl border border-green-100 bg-green-50 p-5 shadow-sm">
                <h3 className="font-semibold text-green-700">Suggestions</h3>

                <ul className="mt-4 ml-5 list-disc space-y-3 leading-7 text-slate-700">
                  <li>Add Docker experience.</li>

                  <li>Include measurable project achievements.</li>

                  <li>Mention cloud technologies.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
