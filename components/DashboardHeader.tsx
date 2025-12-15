import React from 'react';
import { Button } from './ui/components';
import { Plus } from 'lucide-react';
import { APP_CONFIG } from '../constants';

interface DashboardHeaderProps {
  onAddMember?: () => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onAddMember }) => {
  return (
    <header className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-6 sm:mb-8" role="banner">
      <div className="flex-1">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">{APP_CONFIG.title}</h1>
        <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl">
          {APP_CONFIG.description}
        </p>
      </div>
      <Button 
        className="shadow-lg shadow-primary/25 gap-2 w-full sm:w-auto"
        onClick={onAddMember}
        aria-label="Add new member"
      >
        <Plus size={18} aria-hidden="true" />
        <span className="text-sm sm:text-base">Add member</span>
      </Button>
    </header>
  );
};

export default DashboardHeader;

