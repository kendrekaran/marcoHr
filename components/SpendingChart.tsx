import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button } from './ui/components';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SpendingData } from '../types';
import { ChevronDown, Calendar } from 'lucide-react';
import { RankingIcon } from '@phosphor-icons/react';
import { spendingData } from '../data/mockData';
import { CHART_COLORS } from '../constants';

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  return (
    <div 
      className="bg-white p-3 border border-gray-100 shadow-lg rounded-lg text-sm"
      role="tooltip"
      aria-label={`Spending data for ${label}`}
    >
      <p className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
        <Calendar size={14} className="text-gray-400" aria-hidden="true" /> 
        {label}
      </p>
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-2 h-2 rounded-full" 
              style={{ backgroundColor: entry.color }}
              aria-hidden="true"
            />
            <span className="text-gray-500 capitalize">{entry.name}:</span>
            <span className="font-medium text-gray-900">
              ${(entry.value / 1000).toFixed(0)}k
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

interface SpendingChartProps {
  data?: SpendingData[];
}

const SpendingChart: React.FC<SpendingChartProps> = ({ data = spendingData }) => {
  const hasData = data && data.length > 0;

  return (
    <Card className="col-span-1 lg:col-span-3 px-8" role="region" aria-label="Spending chart">
      <CardHeader className="flex flex-row items-center justify-between border-b border-gray-200 px-0 pb-4 mb-4">
        <div className="space-y-1">
          <CardTitle className="flex items-center gap-2 text-xl text-gray-800">
            <RankingIcon size={24} weight="bold" aria-hidden="true" />
            Spending
          </CardTitle>
        </div>
        
        <div className="flex gap-2" role="group" aria-label="Chart filters">
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 text-xs h-6"
            aria-label="Select year"
          >
            2024 <ChevronDown size={14} aria-hidden="true" />
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="gap-2 text-xs h-6"
            aria-label="Select time period"
          >
            Years <ChevronDown size={14} aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="px-0">
        <div className="flex items-center gap-4 text-xs font-medium mb-4" role="list" aria-label="Chart legend">
          <div className="flex items-center gap-1.5" role="listitem">
            <div 
              className="w-2.5 h-2.5 rounded-full bg-cyan-400"
              aria-hidden="true"
            />
            <span className="text-gray-600">Salary</span>
          </div>
          <div className="flex items-center gap-1.5" role="listitem">
            <div 
              className="w-2.5 h-2.5 rounded-full bg-blue-600"
              aria-hidden="true"
            />
            <span className="text-gray-600">Taxes (10%-15%)</span>
          </div>
        </div>
        {hasData ? (
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={CHART_COLORS.salary} stopOpacity={0.1}/>
                    <stop offset="95%" stopColor={CHART_COLORS.salary} stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="salary" 
                  stroke={CHART_COLORS.salary} 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorSalary)" 
                  name="salary"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-[300px] flex items-center justify-center">
            <p className="text-sm text-gray-500">No spending data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default React.memo(SpendingChart);