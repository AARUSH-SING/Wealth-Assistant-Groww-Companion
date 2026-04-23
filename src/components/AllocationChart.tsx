import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { AssetAllocation } from "@/lib/types";
import { ALLOCATION_COLORS, ALLOCATION_LABELS } from "@/lib/constants";

interface AllocationChartProps {
  allocation: AssetAllocation;
  size?: number;
  centerLabel?: string;
  centerValue?: string;
}

export const AllocationChart = ({ allocation, size = 200, centerLabel, centerValue }: AllocationChartProps) => {
  const data = Object.entries(allocation)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({ name: ALLOCATION_LABELS[key], key, value }));

  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              innerRadius={size * 0.32}
              outerRadius={size * 0.46}
              paddingAngle={2}
              stroke="none"
            >
              {data.map((d) => (
                <Cell key={d.key} fill={ALLOCATION_COLORS[d.key]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        {(centerLabel || centerValue) && (
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              {centerLabel && <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{centerLabel}</p>}
              {centerValue && <p className="font-display text-lg font-semibold text-foreground mt-0.5">{centerValue}</p>}
            </div>
          </div>
        )}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-5 gap-y-1.5 w-full max-w-xs">
        {data.map((d) => (
          <li key={d.key} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-muted-foreground">
              <span className="h-2 w-2 rounded-full" style={{ background: ALLOCATION_COLORS[d.key] }} />
              {d.name}
            </span>
            <span className="font-medium text-foreground">{d.value.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
