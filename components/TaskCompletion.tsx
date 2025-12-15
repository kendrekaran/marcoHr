import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/components';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Files } from '@phosphor-icons/react';
import { taskCompletionData } from '../data/mockData';
import { CHART_COLORS } from '../constants';

const COLORS = [CHART_COLORS.done, CHART_COLORS.remaining];

interface TaskCompletionProps {
  data?: typeof taskCompletionData;
}

const TaskCompletion: React.FC<TaskCompletionProps> = ({ 
  data = taskCompletionData 
}) => {
  const chartData = [
    { name: 'Done', value: data.done },
    { name: 'Remaining', value: data.remaining },
  ];

  const completionPercentage = ((data.totalDone / data.totalTasks) * 100).toFixed(1);

  return (
    <Card className="col-span-1" role="region" aria-label="Task completion">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-gray-800 font-medium border-b border-gray-200 pb-4 mb-4">
          <Files size={24} className="text-gray-600" aria-hidden="true" />
          Task To Do 
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center pb-8 -px-6">
        <div className="w-full h-[180px] relative" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="80%"
                startAngle={180}
                endAngle={0}
                innerRadius={60}
                outerRadius={85}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
                cornerRadius={5}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-[60%] left-1/2 transform -translate-x-1/2 text-center">
            <h4 className="text-3xl font-semibold text-gray-900" aria-label={`Completion: ${completionPercentage}%`}>
              {completionPercentage}%
            </h4>
            <p className="text-xs text-gray-500 font-medium mt-1">
              {data.totalDone}/{data.totalTasks} Total task done
            </p>
          </div>
        </div>
        
        <div className="text-center mt-2">
          <p className="text-xs text-muted leading-relaxed">
            <span className="text-success font-semibold">
              +{data.growth}% <span className="text-gray-900 font-medium">from complete this year</span>
            </span>
            <br/>
            The percentage of year completed over a certain
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default React.memo(TaskCompletion);