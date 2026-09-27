import React from "react";
import { Link } from "react-router-dom";
import { Compass, Home, Search, ArrowRight } from "lucide-react";
import { Button } from "../components/common/Button";

export const NotFound: React.FC = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-10 border border-slate-200/80 shadow-soft-xl text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-teal-50 text-[#0F766E] flex items-center justify-center mx-auto">
          <Compass className="w-10 h-10 animate-spin-slow" />
        </div>
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#0F766E] block mb-1">Error 404</span>
          <h1 className="text-3xl font-extrabold font-display text-slate-900">Trail Not Found</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
            The destination or route you are searching for may have been moved, renamed, or is currently uncharted.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <Link to="/">
            <Button variant="primary" className="w-full justify-center gap-2">
              <Home className="w-4 h-4" /> Return to Homepage
            </Button>
          </Link>
          <Link to="/tours">
            <Button variant="outline" className="w-full justify-center gap-2">
              <Search className="w-4 h-4" /> Browse Tour Catalog
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
