"use client";

import React from "react";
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
  if (!data || data.length === 0) {
    return (
      <div className="h-60 flex items-center justify-center text-[#a89b99] text-xs">
        No category revenue data.
      </div>
    );
  }

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const p = payload[0].payload;
      return (
        <div className="bg-[#14090b] text-white p-2.5 rounded-lg shadow-lg text-xs space-y-1">
          <p className="font-semibold text-[#e8e2dc]">{p.category_name}</p>
          <p className="font-bold text-[#F6E1E5]">{formatCurrency(p.revenue)}</p>
          <p className="text-[#a89b99]">{p.percentage}% of catalog sales</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 w-full">
      <div className="w-44 h-44 sm:w-48 sm:h-48 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Tooltip content={<CustomTooltip />} />
            <Pie
              data={data}
              innerRadius={48}
              outerRadius={70}
              paddingAngle={3}
              dataKey="revenue"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="flex-1 w-full space-y-2 min-w-0">
        {data.map((cat, idx) => (
          <div
            key={cat.category_name}
            className="flex items-center justify-between gap-3 text-xs w-full py-1 border-b border-[#f3ede7]/60 last:border-b-0"
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <span
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: COLORS[idx % COLORS.length] }}
              />
              <span className="font-medium text-[#2a1b1e] truncate" title={cat.category_name}>
                {cat.category_name}
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 flex-shrink-0 text-right tabular-nums">
              <span className="font-bold text-[#14090b]">{formatCurrency(cat.revenue)}</span>
              <span className="text-[#a89b99] font-medium text-[11px]">({cat.percentage}%)</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

