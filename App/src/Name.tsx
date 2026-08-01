import { ArrowRight, Sparkles } from "lucide-react";

type FeatureCardProps = {
  title: string;
  description: string;
  badge?: string;
};

const FeatureCard = ({
  title,
  description,
  badge = "New",
}: FeatureCardProps) => {
  return (
    <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-2xl">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative z-10">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
          <Sparkles size={14} />
          {badge}
        </span>

        {/* Title */}
        <h2 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
          {title}
        </h2>

        {/* Description */}
        <p className="mt-3 leading-7 text-slate-600">
          {description}
        </p>

        {/* Button */}
        <button className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white transition-all duration-300 hover:bg-indigo-600">
          Explore
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </div>
  );
};

export default FeatureCard;