import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';

const engagementData = [
  { name: 'Jan', value: 80 },
  { name: 'Feb', value: 80 },
  { name: 'Mar', value: 80 },
  { name: 'Apr', value: 80 },
  { name: 'May', value: 80 },
  { name: 'Jun', value: 80 },
];

const phishingData = [
  { name: 'Q1', value: 60 },
  { name: 'Q2', value: 55 },
  { name: 'Q3', value: 70 },
  { name: 'Q4', value: 65 },
];

const CustomBar = (props: any) => {
  const { fill, x, y, width, height } = props;
  return (
    <g>
      {/* Bar body */}
      <rect x={x} y={y} width={width} height={height} rx={2} fill="#e5eaf0" />
      {/* Top border */}
      <rect x={x} y={y} width={width} height={3} fill="#222A36" />
    </g>
  );
};

const DashboardCharts = () => {
  return (
    <div className="grid grid-cols-2 gap-6 mb-10">
      <div className="bg-white rounded-xl border border-[#e5eaf0] p-6">
        <h3 className="font-semibold text-[#1a2433] mb-2">Campaign Engagement Over Time</h3>
        <div className="text-3xl font-bold text-[#1a2433] mb-1">+15%</div>
        <div className="text-sm mb-4">
          <span className="text-[#64748b]">Last 6 Months </span>
          <span className="text-green-600 font-semibold">+15%</span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={engagementData} barSize={36} margin={{ left: 10, right: 10 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 15, fill: '#2563eb', fontWeight: 600 }} />
            <YAxis hide />
            <Tooltip cursor={{ fill: 'transparent' }} />
            <Bar dataKey="value" shape={<CustomBar />} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl border border-[#e5eaf0] p-6">
        <h3 className="font-semibold text-[#1a2433] mb-2">Phishing Simulation Results</h3>
        <div className="text-3xl font-bold text-[#1a2433]">-5%</div>
        <div className="text-sm mb-4">
          <span className="text-[#64748b]">Last 12 Months </span>
          <span className="text-orange-600 font-semibold">-5%</span>
        </div>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={phishingData} margin={{ left: 10, right: 10 }}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 15, fill: '#2563eb', fontWeight: 600 }} />
            <YAxis hide />
            <Tooltip cursor={{ stroke: 'transparent' }} />
            <Line type="monotone" dataKey="value" stroke="#222A36" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardCharts;
