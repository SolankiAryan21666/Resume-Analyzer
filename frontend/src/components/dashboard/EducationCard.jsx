import { GraduationCap } from "lucide-react";
import Card from "./Card";

const EducationCard = ({ education }) => {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow">
          <GraduationCap className="text-white" size={20} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">Education</h2>

          <p className="text-sm text-gray-500">
            Academic qualifications detected
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-blue-100 bg-blue-50 p-3">
        <p className="text-sm leading-5 text-gray-600">
          Your education section is important for both recruiters and ATS
          systems. Ensure your degree, institution and graduation year are
          clearly mentioned.
        </p>
      </div>

      {/* Content */}

      {!education || education === "Not Found" ? (
        <div className="flex flex-col items-center justify-center py-5 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
            <GraduationCap className="text-blue-600" size={26} />
          </div>

          <h3 className="mt-3 text-base font-semibold text-gray-800">
            Education Not Found
          </h3>

          <p className="mt-2 max-w-xs text-sm leading-5 text-gray-500">
            Add your degree, college and graduation year to improve ATS
            compatibility.
          </p>
        </div>
      ) : (
        <div className="max-h-48 overflow-y-auto pr-1">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="whitespace-pre-line text-sm leading-6 text-gray-700">
              {education}
            </p>
          </div>
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gray-100 pt-4">
        <div className="rounded-lg bg-slate-50 p-3 text-center">
          <p className="text-xs uppercase tracking-wide text-gray-500">
            Education
          </p>

          <p
            className={`text-base font-semibold ${
              education && education !== "Not Found"
                ? "text-green-600"
                : "text-red-500"
            }`}
          >
            {education && education !== "Not Found" ? "Found" : "Missing"}
          </p>
        </div>

        <div className="rounded-lg bg-slate-50 p-3 text-center">
          <p className="text-xs uppercase tracking-wide text-gray-500">
            ATS Impact
          </p>

          <p className="text-base font-semibold text-blue-600">High</p>
        </div>
      </div>
    </Card>
  );
};

export default EducationCard;
