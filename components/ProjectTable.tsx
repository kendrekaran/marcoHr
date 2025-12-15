import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, Progress } from './ui/components';
import { Project } from '../types';
import { Users } from 'lucide-react';
import { Money } from '@phosphor-icons/react';
import { projects } from '../data/mockData';
import EmptyState from './EmptyState';

interface ProjectTableProps {
  projects?: Project[];
}

const ProjectTable: React.FC<ProjectTableProps> = ({ projects: projectsData = projects }) => {
  const hasProjects = projectsData && projectsData.length > 0;

  return (
    <Card className="col-span-1 lg:col-span-2 overflow-hidden" role="region" aria-label="Projects table">
      <CardHeader>
        <CardTitle>All Projects</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {hasProjects ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left" role="table" aria-label="Projects list">
              <thead className="bg-gray-50 w-full text-xs text-gray-500 uppercase border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 font-medium" scope="col">
                    Project Name
                  </th>
                  <th className="px-2 py-4 font-medium" scope="col">
                    <div className="flex items-center gap-2">
                      <Users size={16} aria-hidden="true" />
                      Total member
                    </div>
                  </th>
                  <th className="px-6 py-4 font-medium" scope="col">
                    <div className="flex items-center gap-2">
                      <Money size={16} aria-hidden="true" />
                      Due
                    </div>
                  </th>
                  <th className="px-6 py-4 font-medium w-1/4" scope="col">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {projectsData.map((project) => (
                  <tr 
                    key={project.id} 
                    className="hover:bg-gray-50/50 transition-colors"
                    role="row"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden shrink-0 border border-gray-100">
                          <img 
                            src={project.logo} 
                            alt={`${project.name} logo`} 
                            className="w-6 h-6 object-contain"
                            loading="lazy"
                            onError={(e) => {
                              const target = e.currentTarget;
                              target.style.display = 'none';
                              if (target.parentElement) {
                                target.parentElement.textContent = project.name.charAt(0).toUpperCase();
                              }
                            }}
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{project.name}</p>
                          <p className="text-xs text-gray-500">{project.description}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 font-medium">
                      {project.totalMembers} {project.totalMembers === 1 ? 'Member' : 'Members'}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      <time dateTime={project.dueDate}>{project.dueDate}</time>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <Progress 
                          value={project.progress} 
                          className="h-2" 
                          aria-label={`Progress: ${project.progress}%`}
                        />
                        <span className="text-xs font-medium text-gray-700 w-8" aria-hidden="true">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState 
            title="No projects found"
            description="There are no projects to display at this time."
          />
        )}
      </CardContent>
    </Card>
  );
};

export default React.memo(ProjectTable);