import { FaCrown, FaLock } from "react-icons/fa";
import { FiArrowRight } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


export default function NotSubbed() {

  const navigate = useNavigate();
  
    return (
      <div className="flex h-full w-full items-center justify-center p-6">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-800 dark:bg-gray-900">
  
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <FaCrown size={28} />
          </div>
  
          <h2 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white font-bric">
            Unlock Courtly Pro
          </h2>
  
          <p className="mb-6 text-sm leading-6 text-gray-500 dark:text-gray-400 font-sora">
            You haven't subscribed to Pro yet. Subscribe to Courtly Pro to
            access this feature and get the most out of your workspace.
          </p>
  
          <div className="mb-6 flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 font-jet">
            <FaLock size={13} />
            <span>This feature is available to Pro subscribers only.</span>
          </div>
  
          <button
            onClick={() => {
              navigate("/dashboard/subscriptions")
            }}
            className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 font-sora"
          >
            Subscribe to Pro
            <FiArrowRight size={17} />
          </button>
        </div>
      </div>
    );
  }