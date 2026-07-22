import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import Card from "./Card";

const MissingSkillsCard = ({ skills = [] }) => {
  const getPriority = () => {
    if (skills.length >= 10) return "High";
    if (skills.length >= 5) return "Medium";
    return "Low";
  };

  const getPriorityColor = () => {
    if (skills.length >= 10) return "text-red-600";
    if (skills.length >= 5) return "text-orange-600";
    return "text-green-600";
  };

  return (
    <Card className="h-full transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-500 to-orange-500 shadow-lg">
            <AlertTriangle size={22} className="text-white" />
          </div>

          <div>
            <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
              Missing Skills
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Required skills that were not detected
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-3xl font-extrabold text-red-600">
            {skills.length}
          </p>

          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
            Skills
          </p>
        </div>
      </div>

      {/* Info */}
      <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4">
        <div className="flex items-start gap-3">
          <ShieldAlert
            size={18}
            className="mt-0.5 flex-shrink-0 text-red-600"
          />

          <p className="text-sm leading-7 text-slate-600">
            These important skills appear in the Job Description but were not
            found in your resume. Adding them where appropriate can improve your
            ATS score.
          </p>
        </div>
      </div>

      {/* Skills */}
      {skills.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100">
            <CheckCircle2 size={30} className="text-green-600" />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-green-700">
            Excellent Match
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Great job! Your resume already includes all important skills from
            the uploaded Job Description.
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
                  border-red-200
                  bg-red-50
                  px-4
                  py-2
                  text-sm
                  font-medium
                  text-red-700
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-red-600
                  hover:bg-red-600
                  hover:text-white
                  hover:shadow-md
                  cursor-default
                "
              >
                <AlertTriangle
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
                Missing
              </p>

              <p className="mt-2 text-2xl font-bold text-red-600">
                {skills.length}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Priority
              </p>

              <p className={`mt-2 text-lg font-bold ${getPriorityColor()}`}>
                {getPriority()}
              </p>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

export default MissingSkillsCard;
