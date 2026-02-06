import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  subtitle?: string;
  trend?: string;
  color?: 'green' | 'blue' | 'yellow' | 'red';
}

export function StatCard({
  title,
  value,
  icon: Icon,
  subtitle,
  trend,
  color = 'green',
}: StatCardProps) {
  const colorClasses = {
    green: 'bg-[#E8F5E9] text-[#2E7D32]',
    blue: 'bg-[#E3F2FD] text-[#1976D2]',
    yellow: 'bg-[#FFFBEA] text-[#F4D03F]',
    red: 'bg-[#FDECEA] text-[#E74C3C]',
  };

  const bgColor = colorClasses[color];

  return (
    <div className="bg-[rgb(232,245,233)] rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-[#6B7280] mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-[#1F2937] mb-1">{value}</h3>
          {subtitle && <p className="text-xs text-[#6B7280]">{subtitle}</p>}
          {trend && <p className="text-xs text-[#2E7D32] mt-2">{trend}</p>}
        </div>

        {Icon && (
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${bgColor}`}>
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}