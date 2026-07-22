import { Briefcase, BadgeCheck, Clock3 } from "lucide-react";
import Card from "./Card";

const ExperienceCard = ({ experience }) => {
  const isFresher =
    !experience ||
    experience === "Not Found" ||
    experience.toLowerCase() === "fresher";

  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow">
          <Briefcase className="text-white" size={20} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">Experience</h2>

          <p className="text-sm text-gray-500">
            Professional experience detected
          </p>
        </div>
      </div>

      {isFresher ? (
        <div className="flex flex-col items-center text-center py-4">
          <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-3">
            <Clock3 className="text-blue-600" size={24} />
          </div>

          <h3 className="text-base font-semibold text-gray-900">Fresher</h3>

          <span className="mt-2 rounded-full border border-blue-200 bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Entry Level
          </span>

          <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
            No professional experience was detected. Focus on internships,
            personal projects, certifications and open-source contributions to
            strengthen your resume.
          </p>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <BadgeCheck className="text-green-600" size={18} />

            <span className="font-semibold text-green-700">
              Experience Found
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
            <p className="whitespace-pre-line text-sm leading-6 text-gray-700">
              {experience}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Status
              </p>

              <p className="mt-1 text-sm font-semibold text-green-600">
                Experience Found
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-3 text-center">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Profile
              </p>

              <p className="mt-1 text-sm font-semibold text-blue-600">
                Professional
              </p>
            </div>
          </div>

          <div className="mt-3">
            <span className="inline-flex items-center rounded-full border border-green-200 bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              Experienced Candidate
            </span>
          </div>
        </div>
      )}
    </Card>
  );
};

export default ExperienceCard;
