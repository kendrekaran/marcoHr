import React, { useState } from 'react';
import { 
  Layout, 
  Users, 
  Receipt, 
  Clock, 
  Gift, 
  User, 
  Briefcase, 
  FileText, 
  Gear, 
  Question,
  ChartPie
} from '@phosphor-icons/react';
import { Avatar, Separator } from './ui/components';
import { SidebarClose, Menu } from 'lucide-react';
import { APP_CONFIG } from '../constants';


const PerformanceIcon: React.FC<{ size?: number; className?: string }> = ({ size = 18, className = '' }) => (
  <div className={`relative flex items-center justify-center w-[18px] h-[18px] ${className}`}>
    <svg width={18} height={18} viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="9" cy="9" r="9" fill="#6D4AFE"/>
      <path d="M 9 9 L 9 0 A 9 9 0 0 1 0 9 Z" fill="white"/>
    </svg>
  </div>
);

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobileOpen = false, onMobileToggle }) => {
  const menuItems = [
    { label: 'Dashboard', icon: Layout, href: '#dashboard' },
    { label: 'People', icon: Users, href: '#people' },
    { label: 'Payslip', icon: Receipt, href: '#payslip' },
    { label: 'Time tools', icon: Clock, href: '#time-tools' },
    { label: 'Benefited', icon: Gift, href: '#benefited' },
    { label: 'Performance', icon: ChartPie, active: true, href: '#performance' },
    { label: 'Personal details', icon: User, href: '#personal' },
    { label: 'Job & Reference', icon: Briefcase, href: '#job' },
    { label: 'Document', icon: FileText, href: '#document' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // In a real app, this would handle navigation
    if (onMobileToggle) {
      onMobileToggle();
    }
  };

  return (
    <>
     
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onMobileToggle}
          aria-hidden="true"
        />
      )}
      
      <aside 
        className={`w-64 h-screen bg-white border-r border-border flex flex-col fixed left-0 top-0 z-50 transition-transform duration-300 lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
       
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <img 
                src="/logo.png" 
                alt={`${APP_CONFIG.name} logo`} 
                className="w-8 h-8"
                loading="eager"
              />
              <span className="font-semibold text-xl tracking-tight text-gray-900">
                {APP_CONFIG.name}
              </span>
            </div>
            <button
              onClick={onMobileToggle}
              className="p-1 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Close sidebar"
              {...(isMobileOpen && { 'aria-expanded': 'true' })}
            >
              <SidebarClose size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

       
        <nav className="flex-1 overflow-y-auto py-6 px-6 space-y-1" role="navigation" aria-label="Main menu">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={handleNavClick}
              className={`relative flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
                item.active 
                  ? 'bg-gray-100 text-primary' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.active && (
                <div 
                  className="absolute -left-6 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#6D4AFE] rounded-r-full"
                  aria-hidden="true"
                />
              )}
              {item.label === 'Performance' ? (
                <PerformanceIcon size={18} />
              ) : (
                <item.icon 
                  size={18} 
                  weight={item.active ? 'fill' : 'regular'} 
                  className={item.active ? 'text-primary' : 'text-gray-500'}
                  aria-hidden="true"
                />
              )}
              {item.label}
            </a>
          ))}
        </nav>

       
        <div className="px-3 pb-2 space-y-1">
          <a 
            href="#settings" 
            onClick={handleNavClick}
            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <Gear size={18} weight="regular" className="text-gray-500" aria-hidden="true" />
            Setting
          </a>
          <a 
            href="#support" 
            onClick={handleNavClick}
            className="flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            <Question size={18} weight="regular" className="text-gray-500" aria-hidden="true" />
            Support
          </a>
        </div>

       
        <div className="p-4">
          <Separator className="mb-4" />
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2">
            <Avatar 
              src="https://pbs.twimg.com/profile_images/1935010686066978816/yynD7zek_400x400.jpg" 
              alt="User profile" 
              fallback="SM" 
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">Shahid Miah</p>
              <p className="text-xs text-muted truncate">hello@wavespace.agency</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;