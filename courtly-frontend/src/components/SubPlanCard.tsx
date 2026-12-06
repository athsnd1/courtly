import { TbCurrencyNaira } from "react-icons/tb";

interface SubPlanCardProps {
  amount: number;
  planName: string;
  onInitiate: () => void;
}

export default function SubPlanCard({
  amount,
  planName,
  onInitiate,
}: SubPlanCardProps) {
  const isPro = planName === "Pro Plan";

  return (
    <button
      type="button"
      onClick={onInitiate}
      className={`group relative flex w-full max-w-[320px] flex-col items-center rounded-3xl border bg-cards p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 cursor-pointer ${
        isPro
          ? "border-green-700/50 hover:border-green-700 focus-visible:ring-green-700"
          : "border-accent-blue/40 hover:border-accent-blue focus-visible:ring-accent-blue"
      }`}
    >
      {isPro && (
        <span className="absolute -top-3 rounded-full bg-green-700 px-4 py-1 text-xs font-semibold text-white shadow-sm">
          RECOMMENDED
        </span>
      )}

      <h2
        className={`mt-2 font-sora text-xl font-semibold ${
          isPro ? "text-green-700" : "text-accent-blue"
        }`}
      >
        {planName}
      </h2>

      <div className="my-6 flex flex-col items-center gap-2">
        {isPro && (
          <p className="flex items-center text-sm text-gray-400 line-through">
            <TbCurrencyNaira />
            10,000
          </p>
        )}

        <div className="flex items-center gap-1">
          <TbCurrencyNaira
            className={`text-3xl ${
              isPro ? "text-green-700" : "text-accent-blue"
            }`}
          />
          <span className="font-jet text-4xl font-bold text-textcol">
            {amount.toLocaleString("en-NG")}
          </span>
        </div>

        <span className="text-sm text-gray-500">
          {amount === 0 ? "Free forever" : "per month"}
        </span>
      </div>

      <div
        className={`mt-auto w-full rounded-xl py-3 text-sm font-semibold text-white transition-colors ${
          isPro
            ? "bg-green-700 group-hover:bg-green-800"
            : "bg-accent-blue group-hover:opacity-90"
        }`}
      >
        {amount === 0 ? "Get started" : "Subscribe now"}
      </div>
    </button>
  );
}