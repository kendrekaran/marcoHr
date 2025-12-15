import React, { useMemo, useRef } from 'react';
import { Card, CardContent } from './ui/components';
import { AreaChart, Line, Area, ResponsiveContainer, YAxis } from 'recharts';
import { KPIMetric } from '../types';

interface KPICardProps {
  metric: KPIMetric;
}

const KPICard: React.FC<KPICardProps> = ({ metric }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Memoize calculations for performance
  const chartConfig = useMemo(() => {
    const gradientId = `gradient-${metric.title.replace(/\s+/g, '-').toLowerCase()}`;
    const minValue = Math.min(...metric.data.map(d => d.value));
    const maxValue = Math.max(...metric.data.map(d => d.value));
    const padding = (maxValue - minValue) * 0.1; // 10% padding
    
    return { gradientId, minValue, maxValue, padding };
  }, [metric.title, metric.data]);

  return (
    <Card className="pt-4" role="article" aria-label={`KPI: ${metric.title}`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900" aria-label={`Value: ${metric.value}`}>
              {metric.value}
            </h3>
            <p className="text-sm text-muted">{metric.title}</p>
          </div>
        </div>
        
        <div className="flex items-end justify-between h-12 mt-4">
          <div className="mb-1">
            <span className="text-md font-semibold" aria-label={`Growth: ${metric.growth}%`}>
              +{metric.growth}%
            </span>
            <span className="text-xs text-muted block">This yearly</span>
          </div>
          <div className="w-24 h-12" ref={containerRef} aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metric.data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id={chartConfig.gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={metric.color} stopOpacity={0.2} />
                    <stop offset="95%" stopColor={metric.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <YAxis hide domain={[chartConfig.minValue - chartConfig.padding, chartConfig.maxValue + chartConfig.padding]} />
                <Area
                  type="monotone"
                  dataKey="value"
                  fill={`url(#${chartConfig.gradientId})`}
                  fillOpacity={1}
                  stroke="none"
                  isAnimationActive={false}
                  base={chartConfig.minValue - chartConfig.padding}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke={metric.color} 
                  strokeWidth={2} 
                  dot={false} 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default React.memo(KPICard);