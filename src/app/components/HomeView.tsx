import { Trash2, TrendingUp, Battery, Bell } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { StatCard } from './StatCard';
import { CircularProgress } from './CircularProgress';
import { useState, useEffect } from 'react';

const chartData = [
  { date: 'Jan 15', bin01: 45, bin02: 52, bin03: 38 },
  { date: 'Jan 16', bin01: 68, bin02: 71, bin03: 55 },
  { date: 'Jan 17', bin01: 82, bin02: 85, bin03: 73 },
  { date: 'Jan 18', bin01: 95, bin02: 98, bin03: 88 },
  { date: 'Jan 19', bin01: 38, bin02: 42, bin03: 35 },
  { date: 'Jan 20', bin01: 62, bin02: 58, bin03: 51 },
];

const funFacts = [
  {
    title: '🌱 Environmental Impact',
    description: 'The smart waste management system has helped reduce carbon emissions by 23% through optimized collection routes and scheduling.',
  },
  {
    title: '♻️ Waste Prevented',
    description: 'Over 2,450 kg of waste has been properly segregated and recycled this month, preventing it from reaching landfills.',
  },
  {
    title: '🌍 Sustainability Milestone',
    description: 'AI-based monitoring has improved collection efficiency by 34%, reducing unnecessary trips and fuel consumption.',
  },
  {
    title: '📊 Data-Driven Results',
    description: 'Real-time monitoring has led to a 42% reduction in overflow incidents across all monitored locations.',
  },
];

export function HomeView() {
  const [currentFactIndex, setCurrentFactIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFactIndex((prev) => (prev + 1) % funFacts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8 bg-gradient-to-b from-[#F7FBF9] to-[#ECF7EF] min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-[28px] font-semibold text-[#1F2937] mb-2">
            Smart AI Waste Management Dashboard
          </h1>
          <p className="text-base text-[#6B7280]">
            Cleaner Cities Through Smarter Waste Management
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Garbage Collected"
            value="3,250 kg"
            icon={Trash2}
            subtitle="This month"
            trend="↑ 12% from last month"
            color="green"
          />
          
          {/* Custom card with circular progress for 4 compartments */}
          <div className="bg-[rgb(232,245,233)] rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex flex-col h-full">
              <p className="text-sm text-[#6B7280] mb-3 flex items-center gap-2 font-medium">
                Compartment Levels
                <Trash2 className="w-4 h-4 text-[#2E7D32]" />
              </p>
              <div className="grid grid-cols-2 gap-x-2 gap-y-4 place-items-center flex-1">
                <div className="flex flex-col items-center">
                  <CircularProgress value={45} size={60} strokeWidth={5} fontSize="text-sm" color="#2E7D32" />
                  <span className="text-xs text-[#4B5563] mt-1 font-medium">Wet</span>
                </div>
                <div className="flex flex-col items-center">
                  <CircularProgress value={72} size={60} strokeWidth={5} fontSize="text-sm" color="#2E7D32" />
                  <span className="text-xs text-[#4B5563] mt-1 font-medium">Dry</span>
                </div>
                <div className="flex flex-col items-center">
                  <CircularProgress value={28} size={60} strokeWidth={5} fontSize="text-sm" color="#2E7D32" />
                  <span className="text-xs text-[#4B5563] mt-1 font-medium">Metal</span>
                </div>
                <div className="flex flex-col items-center">
                  <CircularProgress value={15} size={60} strokeWidth={5} fontSize="text-sm" color="#2E7D32" />
                  <span className="text-xs text-[#4B5563] mt-1 font-medium">Plastic</span>
                </div>
              </div>
            </div>
          </div>
          
          <StatCard
            title="Average Battery Level"
            value="78%"
            icon={Battery}
            subtitle="IoT sensors"
            color="green"
          />
          <StatCard
            title="Total Alerts Triggered"
            value="14"
            icon={Bell}
            subtitle="Last 7 days"
            color="yellow"
          />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-[#1F2937] mb-6">Garbage Collected Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6B7280" />
              <YAxis stroke="#6B7280" label={{ value: 'Fill Level (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '8px' }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="bin01" 
                stroke="#2E7D32" 
                strokeWidth={2} 
                name="Andheri East"
                dot={{ fill: '#2E7D32', r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="bin02" 
                stroke="#66BB6A" 
                strokeWidth={2} 
                name="Bandra West"
                dot={{ fill: '#66BB6A', r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="bin03" 
                stroke="#81C784" 
                strokeWidth={2} 
                name="Kurla"
                dot={{ fill: '#81C784', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gradient-to-r from-[#E8F5E9] to-[#F1F8E9] rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#1F2937]">Insights & Impact</h2>
            <div className="flex gap-2">
              {funFacts.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentFactIndex ? 'bg-[#2E7D32] w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <div className="min-h-[100px]">
            <h3 className="text-2xl font-semibold text-[#1F2937] mb-3">
              {funFacts[currentFactIndex].title}
            </h3>
            <p className="text-[#1F2937] text-lg">
              {funFacts[currentFactIndex].description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}