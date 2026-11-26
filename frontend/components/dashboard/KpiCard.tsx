"use client";

import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface KpiCardProps {
  title: string;
  value: string;
  deltaPct: number;
  trend: "up" | "down" | "neutral" | string;
  subtext: string;
  icon?: React.ReactNode;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  deltaPct,
  trend,
  subtext,
  icon,
}) => {
  const validDelta = typeof deltaPct === "number" && Number.isFinite(deltaPct) ? deltaPct : 0;
  const isUp = (trend === "up" && validDelta > 0) || validDelta > 0;
  const isDown = (trend === "down" && validDelta < 0) || validDelta < 0;
  const isZero = validDelta === 0;

  return (
    <div className="bg-white rounded-xl border border-[#e8e2dc] p-4 shadow-2xs hover:shadow-xs transition-shadow flex flex-col justify-between h-full min-h-[148px]">
      <div>
        <div className="flex items-start justify-between gap-2">
          <p className="text-[11px] font-semibold text-[#6f6264] uppercase tracking-wider leading-tight line-clamp-2 min-h-[2.4em]">
            {title}
          </p>
          {icon && <div className="text-[#a89b99] flex-shrink-0 mt-0.5">{icon}</div>}
        </div>
        <div className="mt-2">
          <p className="text-2xl font-bold text-[#14090b] tracking-tight tabular-nums break-words">
            {value}
          </p>
        </div>
      </div>
      <div className="mt-3 pt-2.5 border-t border-[#f3ede7] flex items-center justify-between gap-2 flex-wrap">
        <div
          className={cn(
            "inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[11px] font-semibold tabular-nums flex-shrink-0",
            isZero
              ? "bg-[#f3ede7] text-[#a89b99]"
              : "bg-[#FBF1F3] text-[#7b1425]"
          )}
        >
          {isUp ? (
            <TrendingUp size={12} className="flex-shrink-0 text-[#7b1425]" />
          ) : isDown ? (
            <TrendingDown size={12} className="flex-shrink-0 text-[#7b1425]" />
          ) : (
            <Minus size={12} className="flex-shrink-0 text-[#a89b99]" />
          )}
          <span>{validDelta > 0 ? `+${validDelta}%` : `${validDelta}%`}</span>
        </div>
        <p className="text-[11px] text-[#a89b99] truncate flex-1 min-w-[60px] text-right" title={subtext}>
          {subtext}
        </p>
      </div>
    </div>
  );
};

