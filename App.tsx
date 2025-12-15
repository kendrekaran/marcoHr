import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import KPICard from './components/KPICard';
import SpendingChart from './components/SpendingChart';
import ProjectTable from './components/ProjectTable';
import TaskCompletion from './components/TaskCompletion';
import DashboardHeader from './components/DashboardHeader';
import ErrorBoundary from './components/ErrorBoundary';
import LoadingSpinner from './components/LoadingSpinner';
import { kpiMetrics } from './data/mockData';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const handleAddMember = () => {
    // In a real app, this would open a modal or navigate to a form
    console.log('Add member clicked');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="flex h-screen bg-background font-sans">
        <Sidebar 
          isMobileOpen={isMobileMenuOpen}
          onMobileToggle={toggleMobileMenu}
        />
        
        <main className="flex-1 lg:ml-64 overflow-y-auto">
          <div className="max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 pt-16 sm:pt-4 lg:pt-8">
            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden fixed top-4 left-4 z-30 p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
              aria-label="Toggle menu"
              {...(isMobileMenuOpen && { 'aria-expanded': 'true' })}
            >
              <Menu size={20} aria-hidden="true" />
            </button>

            {/* Header */}
            <DashboardHeader onAddMember={handleAddMember} />

            {/* Dashboard Content */}
            <div className="space-y-6">
              {/* Top KPI Cards */}
              <section aria-label="Key Performance Indicators">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                  {kpiMetrics.map((metric, index) => (
                    <KPICard key={`${metric.title}-${index}`} metric={metric} />
                  ))}
                </div>
              </section>

              {/* Main Chart Section */}
              <section aria-label="Spending overview">
                <div className="grid grid-cols-1 gap-6">
                  <SpendingChart />
                </div>
              </section>

              {/* Bottom Section */}
              <section aria-label="Projects and tasks">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <ProjectTable />
                  <TaskCompletion />
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    </ErrorBoundary>
  );
};

export default App;