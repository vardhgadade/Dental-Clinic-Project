import type { FC } from "react";

const FeatureCard:FC= () => {
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-2xl">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
     <h1>HIIIIIIIIIIII</h1>
      </div>
    
  );
};

export default FeatureCard;