'use client'
import { useState } from 'react';
import AdminSidebar from "@/components/admin/sidebar";

// Sample data for different time periods. Will need to be linked to backend later.
const reportsData = {
  week: {
    attendance: { value: 85, change: 5, trend: 'up', period: 'This Week' },
    avgGpa: { value: 2.8, change: -3, trend: 'down', period: 'This Week' },
    totalRevenue: { value: 3850, change: 8, trend: 'up', period: 'This Week' },
    teachersFeedback: { value: 8.9, change: 12, trend: 'up', period: 'This Week' },
    guardianEngagement: { value: 68, change: -8, trend: 'down', period: 'This Week' }
  },
  month: {
    attendance: { value: 82, change: 24, trend: 'up', period: 'This Month' },
    avgGpa: { value: 3.0, change: 10, trend: 'up', period: 'This Month' },
    totalRevenue: { value: 4203, change: 12, trend: 'up', period: 'This Month' },
    teachersFeedback: { value: 9.1, change: 18, trend: 'up', period: 'This Month' },
    guardianEngagement: { value: 72, change: 13, trend: 'down', period: 'This Month' }
  },
  sixMonths: {
    attendance: { value: 79, change: 15, trend: 'up', period: '6 Months' },
    avgGpa: { value: 2.9, change: 7, trend: 'up', period: '6 Months' },
    totalRevenue: { value: 3950, change: 18, trend: 'up', period: '6 Months' },
    teachersFeedback: { value: 8.7, change: 22, trend: 'up', period: '6 Months' },
    guardianEngagement: { value: 75, change: -5, trend: 'down', period: '6 Months' }
  },
  year: {
    attendance: { value: 77, change: 32, trend: 'up', period: 'This Year' },
    avgGpa: { value: 2.7, change: -2, trend: 'down', period: 'This Year' },
    totalRevenue: { value: 3650, change: 25, trend: 'up', period: 'This Year' },
    teachersFeedback: { value: 8.5, change: 28, trend: 'up', period: 'This Year' },
    guardianEngagement: { value: 69, change: -12, trend: 'down', period: 'This Year' }
  }
} as const; //  ensures trend is typed as "up" | "down"

// Time period selector data
const timePeriods = [
  { key: 'week', label: 'Past Week' },
  { key: 'month', label: 'Past Month' },
  { key: 'sixMonths', label: 'Past 6 Months' },
  { key: 'year', label: 'Past Year' }
];

// Circular progress component
const CircularProgress = ({ percentage, size = 120 }: { percentage: number; size?: number }) => {
  const radius = (size - 8) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="4"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#8b5cf6"
          strokeWidth="4"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-300 ease-in-out"
        />
      </svg>
    </div>
  );
};

// Metric card component
const MetricCard = ({ title, data, format = 'percentage' }: {
  title: string;
  data: {
    value: number;
    change: number;
    trend: 'up' | 'down';
    period: string;
  };
  format?: 'percentage' | 'currency' | 'decimal' | 'rating';
}) => {
  const formatValue = (value: number, format: string) => {
    switch (format) {
      case 'currency':
        return `$${value.toLocaleString()}`;
      case 'decimal':
        return value.toFixed(1);
      case 'rating':
        return `${value}/10`;
      default:
        return `${value}%`;
    }
  };

  const getProgressPercentage = (value: number, format: string) => {
    switch (format) {
      case 'currency':
        return Math.min((value / 5000) * 100, 100); // Temp max revenue of $5000. Change later to suit whatever
      case 'decimal':
        return Math.min((value / 4.0) * 100, 100); // GPA out of 4.0
      case 'rating':
        return (value / 10) * 100; // Rating out of 10
      default:
        return value; // Percentage as is
    }
  };

  const progressPercentage = getProgressPercentage(data.value, format);

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6">
      <div className="flex items-center justify-center mb-4">
        <div className="relative">
          <CircularProgress percentage={progressPercentage} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-bold text-gray-900">
              {formatValue(data.value, format)}
            </div>
            {format === 'decimal' && (
              <div className="text-sm text-gray-600 mt-1">Avg GPA</div>
            )}
            {format === 'rating' && (
              <div className="text-sm text-gray-600 mt-1">Avg</div>
            )}
          </div>
        </div>
      </div>
      
      <div className="text-center">
        <div className={`text-sm font-medium mb-1 ${
          data.trend === 'up' ? 'text-green-600' : 'text-red-600'
        }`}>
          {data.change}% {data.trend === 'up' ? '↑' : '↓'}
        </div>
        <div className="text-xs text-gray-500 mb-2">{data.period}</div>
        <div className="text-lg font-semibold text-gray-900">{title}</div>
      </div>
    </div>
  );
};

export default function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'sixMonths' | 'year'>('month');
  const currentData = reportsData[selectedPeriod];

  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
            <div className="flex items-center space-x-3">
              <span className="text-gray-700 font-medium">John Smith</span>
              <div className="w-10 h-10 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Reports Content */}
        <div className="p-6">
          {/* Time Period Selector */}
          <div className="flex flex-wrap gap-2 mb-8">
            {timePeriods.map((period) => (
              <button
                key={period.key}
                onClick={() => setSelectedPeriod(period.key as 'week' | 'month' | 'sixMonths' | 'year')}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedPeriod === period.key
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>

          {/* Metrics grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Top Row */}
            <MetricCard 
              title="Attendance" 
              data={currentData.attendance}
              format="percentage"
            />
            <MetricCard 
              title="Grades" 
              data={currentData.avgGpa}
              format="decimal"
            />
            <MetricCard 
              title="Total Revenue" 
              data={currentData.totalRevenue}
              format="currency"
            />
            
            {/* Botom Row */}
            <div className="md:col-start-1 lg:col-start-2">
              <MetricCard 
                title="Teachers' Feedback" 
                data={currentData.teachersFeedback}
                format="rating"
              />
            </div>
            <div className="md:col-start-2 lg:col-start-3">
              <MetricCard 
                title="Guardian Engagement" 
                data={currentData.guardianEngagement}
                format="percentage"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
