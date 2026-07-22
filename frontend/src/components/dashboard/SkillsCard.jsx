import { CheckCircle2, Sparkles } from "lucide-react";
import Card from "./Card";

const SkillsCard = ({ skills = [] }) => {
  const getStatus = () => {
    if (skills.length >= 15) return "Excellent";
    if (skills.length >= 10) return "Strong";
    if (skills.length >= 5) return "Average";
    return "Needs Work";
  };

  return (
    <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Header */}

      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 shadow-lg">
            <CheckCircle2 className="text-white" size={22} />
          </div>

          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
              Skills Found
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Skills successfully matched with the Job Description
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-3xl font-extrabold text-green-600">
            {skills.length}
          </p>

          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Skills
          </p>
        </div>
      </div>

      {/* Information */}

      <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4">
        <div className="flex items-start gap-3">
          <Sparkles size={18} className="mt-0.5 text-green-600 flex-shrink-0" />

          <p className="text-sm leading-7 text-slate-600">
            These technical skills were detected in your resume and matched with
            the uploaded Job Description.
          </p>
        </div>
      </div>

      {/* Skills */}

      {skills.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
            <CheckCircle2 size={30} className="text-green-600" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-slate-900">
            No Matching Skills
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            We couldn't detect any technical skills matching the uploaded Job
            Description.
          </p>
        </div>
      ) : (
        <div className="mt-6 max-h-52 overflow-y-auto pr-1">
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-green-200
                  bg-green-50
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-green-700
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-green-600
                  hover:bg-green-600
                  hover:text-white
                  hover:shadow-md
                  cursor-default
                "
              >
                <CheckCircle2
                  size={15}
                  className="transition-colors group-hover:text-white"
                />

                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}

      {skills.length > 0 && (
        <div className="mt-6 border-t border-slate-200 pt-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Matched
              </p>

              <p className="mt-2 text-2xl font-bold text-green-600">
                {skills.length}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Status
              </p>

              <p className="mt-2 text-lg font-bold text-green-600">
                {getStatus()}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default SkillsCard;
