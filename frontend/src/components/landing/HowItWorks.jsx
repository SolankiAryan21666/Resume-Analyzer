import { Upload, ClipboardList, ScanSearch, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Upload Resume",
    description:
      "Upload your resume in PDF format. Our system extracts the important information automatically.",
    icon: Upload,
  },
  {
    number: "02",
    title: "Paste Job Description",
    description:
      "Paste the Job Description of the company you want to apply for.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Analyze Resume",
    description:
      "The Resume Analyzer compares your resume with the Job Description and calculates an ATS Match Score.",
    icon: ScanSearch,
  },
  {
    number: "04",
    title: "Get Suggestions",
    description:
      "Receive missing skills, resume improvement suggestions and an ATS compatibility report instantly.",
    icon: Sparkles,
  },
];

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="pt-16 pb-20 lg:pt-20 lg:pb-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}

        <div className="max-w-3xl mx-auto text-center">
          <p className="uppercase tracking-widest text-blue-600 font-semibold">
            How It Works
          </p>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[-0.03em] leading-tight text-gray-900">
            Improve Your Resume In 4 Simple Steps
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-8 text-slate-600">
            Our Resume Analyzer makes the entire process simple and takes less
            than a minute to generate valuable insights.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid gap-6 lg:gap-8 mt-14 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="
                group
                relative
                flex
                flex-col
                rounded-3xl
                border
              border-slate-200
              bg-white
                p-6 sm:p-7
                min-h-[260px]
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-2
              hover:border-blue-200
                hover:shadow-2xl
              "
            >
              {step.number !== "04" && (
                <div className="absolute left-full top-14 hidden h-[2px] w-8 bg-gradient-to-r from-blue-300 to-indigo-300 xl:block" />
              )}

              <div
                className="
                  absolute
                  -left-2
                  -top-6
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  bg-gradient-to-br
                from-blue-600
                to-indigo-600
                  text-lg
                  font-bold
                text-white
                  shadow-xl
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:scale-110
                  group-hover:rotate-3
                "
              >
                {step.number}
              </div>

              <div className="mt-4 mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:shadow-md">
                <step.icon size={28} className="text-blue-600" />
              </div>

              <div className="mt-4 flex flex-1 flex-col">
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
