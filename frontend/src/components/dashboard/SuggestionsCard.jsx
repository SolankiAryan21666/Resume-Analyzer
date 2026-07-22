import { Lightbulb, CircleCheckBig } from "lucide-react";
import Card from "./Card";

const SuggestionsCard = ({ suggestions = [] }) => {
  return (
    <Card className="h-full">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-md">
            <Lightbulb className="text-white" size={20} />
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Suggestions
            </h2>

            <p className="text-sm text-slate-500">
              Improve your ATS compatibility
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="text-2xl sm:text-3xl font-bold text-orange-500">
            {suggestions.length}
          </p>

          <p className="text-[11px] uppercase tracking-[0.25em] text-slate-400">
            TIPS
          </p>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-yellow-100 bg-yellow-50 px-4 py-3">
        <p className="text-sm leading-6 text-gray-600">
          These AI-generated recommendations highlight the most important
          improvements that can increase your ATS compatibility and improve your
          chances of getting shortlisted.
        </p>
      </div>

      {suggestions.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-6">
          <div className="w-14 h-14 rounded-2xl bg-green-100 flex items-center justify-center">
            <CircleCheckBig className="text-green-600" size={28} />
          </div>

          <h3 className="mt-3 text-base font-semibold text-green-700">
            Great Resume
          </h3>

          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-600">
            No major improvements are required. Continue updating your resume
            with new projects and achievements.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {suggestions.map((item, index) => (
              <div
                key={index}
                className="
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  border
                border-yellow-200
                bg-yellow-50
                  p-3 sm:p-4
                  transition-all
                  duration-300 
                  ease-out
                hover:border-yellow-300
                  hover:-translate-y-1
                  hover:shadow-md
                "
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-500 text-sm font-semibold text-white">
                  {index + 1}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-yellow-800">
                      Recommendation
                    </h3>

                    <span className="rounded-full bg-orange-100 text-orange-700 px-3 py-1 text-xs font-semibold">
                      High Impact
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-6 text-gray-700">{item}</p>
                </div>
              </div>
            ))}
          </div>

          {suggestions.length > 0 && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-gray-100 pt-4">
              <div className="rounded-lg bg-slate-50 p-3 sm:p-4 text-center">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Suggestions
                </p>

                <p className="text-lg font-bold text-orange-600">
                  {suggestions.length}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-3 sm:p-4 text-center">
                <p className="text-xs uppercase tracking-wide text-gray-500">
                  Status
                </p>

                <p className="text-base font-semibold text-green-600">
                  Action Required
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </Card>
  );
};

export default SuggestionsCard;
