import {
  FileText,
  Target,
  Code2,
  Search,
  Lightbulb,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    title: "Resume Parsing",
    description:
      "Extract education, experience and technical skills from PDF resumes instantly.",
    icon: FileText,
  },
  {
    title: "ATS Match Score",
    description:
      "Compare your resume against a Job Description and calculate an ATS compatibility score.",
    icon: Target,
  },
  {
    title: "Skill Extraction",
    description:
      "Automatically identify technical skills mentioned in your resume.",
    icon: Code2,
  },
  {
    title: "Missing Skills",
    description:
      "Find important technologies that are missing from your resume.",
    icon: Search,
  },
  {
    title: "Resume Suggestions",
    description: "Receive personalized suggestions to improve resume quality.",
    icon: Lightbulb,
  },
  {
    title: "Education & Experience",
    description: "Analyze your educational background and work experience.",
    icon: GraduationCap,
  },
];

const Features = () => {
  return (
    <section
      id="features"
      className="bg-gradient-to-b from-white to-slate-50 py-16 sm:py-20 lg:py-24 xl:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
            Platform Features
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-[-0.03em] text-gray-900">
            Everything You Need To Improve Your Resume
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 text-slate-600">
            Our Resume Analyzer helps you understand exactly why your resume
            gets rejected and what you should improve before applying.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-14 grid gap-6 sm:gap-7 lg:gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="
                group
                flex
                h-full
                flex-col
                rounded-3xl
                border
              border-slate-200
              bg-white
                p-6
                sm:p-7
                shadow-sm
                transition-all
                duration-300
                cursor-default
                hover:-translate-y-2
              hover:border-blue-200
                hover:shadow-2xl
              "
            >
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                <feature.icon size={28} className="text-white sm:h-8 sm:w-8" />
              </div>

              <h3 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-7 text-slate-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
