"use client";

import React, { useEffect, useRef, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { formatCurrency } from "@/lib/utils";

interface CategoryRevenue {
  category_id?: string;
  category_name: string;
  revenue: number;
  percentage: number;
  orders_count: number;
}

interface CategoryDonutProps {
  data: CategoryRevenue[];
}

const COLORS = ["#7b1425", "#A3243A", "#d49aa4", "#14090b", "#a89b99"];

export const CategoryDonut: React.FC<CategoryDonutProps> = ({ data }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isWide, setIsWide] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setIsWide(entry.contentRect.width >= 900);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  if (!data || data.length === 0) {
    return (
      <div className="h-60 flex items-center justify-center text-[#a89b99] text-xs">
        No category revenue data.
      </div>
    );
  }

  const totalRevenue = data.reduce((acc, curr) => acc + (Number(curr.revenue) || 0), 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const p = payload[0].payload;
      return (
        <div className="bg-[#14090b] text-white p-2.5 rounded-lg shadow-lg text-xs space-y-1 border border-[#3b2f31]">
          <p className="font-semibold text-[#e8e2dc]">{p.category_name}</p>
          <p className="font-bold text-[#F6E1E5]">{formatCurrency(p.revenue)}</p>
          <p className="text-[#a89b99]">{p.percentage}% of catalog sales</p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = () => (
    <div className="w-full divide-y divide-[#f3ede7] border-t border-[#f3ede7]">
      {data.map((cat, idx) => (
        <div
          key={cat.category_name || idx}
          className="flex items-center justify-between gap-2 sm:gap-3 py-2 sm:py-2.5 text-xs w-full"
        >
          {/* Color Dot & Category Name */}
          <div className="flex items-center gap-2 min-w-0 flex-1 pr-1">
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: COLORS[idx % COLORS.length] }}
            />
            <span
              className="font-medium text-[#2a1b1e] line-clamp-2 leading-snug break-words"
              title={cat.category_name}
            >
              {cat.category_name}
            </span>
          </div>

          {/* Amount Column (fixed-width, right-aligned) */}
          <div className="w-20 sm:w-24 text-right font-bold text-[#14090b] tabular-nums flex-shrink-0">
            {formatCurrency(cat.revenue)}
          </div>

          {/* Percentage Column (fixed-width, right-aligned) */}
          <div className="w-12 sm:w-14 text-right text-[#a89b99] font-medium text-[11px] sm:text-xs tabular-nums flex-shrink-0">
            ({cat.percentage}%)
          </div>
        </div>
      ))}
    </div>
  );

  const renderDonut = (sizeClasses = "w-44 h-44 sm:w-48 sm:h-48") => (
    <div className={`relative ${sizeClasses} flex-shrink-0 mx-auto`}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
          <Tooltip content={<CustomTooltip />} />
          <Pie
            data={data}
            innerRadius={52}
            outerRadius={74}
            paddingAngle={3}
            dataKey="revenue"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Centered Total Overlay */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center select-none">
        <span className="text-[10px] font-semibold text-[#8a7c7e] uppercase tracking-wider leading-tight">
          Total
        </span>
        <span
          className="text-sm sm:text-base font-bold text-[#14090b] tracking-tight tabular-nums leading-tight mt-0.5 max-w-[100px] truncate px-1"
          title={formatCurrency(totalRevenue)}
        >
          {formatCurrency(totalRevenue)}
        </span>
      </div>
    </div>
  );

  return (
    <div ref={containerRef} className="w-full">
      {isWide ? (
        <div className="flex flex-row items-center justify-center gap-8 w-full py-2">
          {renderDonut("w-52 h-52")}
          <div className="flex-1 w-full max-w-md">
            {renderLegend()}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center w-full">
          {renderDonut()}
          <div className="w-full mt-3 sm:mt-4">
            {renderLegend()}
          </div>
        </div>
      )}
    </div>
  );
};


