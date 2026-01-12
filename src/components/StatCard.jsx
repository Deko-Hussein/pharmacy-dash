import { useState } from "react";
import AnimatedNumber from "./AnimatedNumber";

export default function StatCard({ title, value, percent, up }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white rounded-xl p-5 shadow flex flex-col gap-2 transition hover:shadow-lg"
      onMouseEnter={() => setHovered(true)}
    >
      <h4 className="text-sm text-slate-500">{title}</h4>

      <h2 className="text-3xl font-bold text-slate-800">
        <AnimatedNumber value={value} start={hovered} />
      </h2>

      <p className={`text-sm ${up ? "text-emerald-500" : "text-red-500"}`}>
        {up ? "↑" : "↓"} {percent} vs last week
      </p>
    </div>
  );
}
