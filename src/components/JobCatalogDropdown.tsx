import { useState, useRef, useEffect } from 'react';
import { jobCatalog } from '../data/mockData';
import { Search, ChevronDown } from 'lucide-react';

interface JobCatalogDropdownProps {
  employeeId: string;
  onSelect: (jobName: string, jobId: string) => void;
  selectedJob?: string;
}

export default function JobCatalogDropdown({ employeeId, onSelect, selectedJob }: JobCatalogDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredJobs = jobCatalog.filter(job =>
    job.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (jobName: string, jobId: string) => {
    onSelect(jobName, jobId);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-left"
      >
        <span className="text-gray-700 truncate">
          {selectedJob || 'Catalog Job Positions'}
        </span>
        <ChevronDown className={`w-4 h-4 text-gray-500 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-50 max-h-80 overflow-hidden flex flex-col">
          <div className="p-2 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search job positions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="overflow-y-auto">
            {filteredJobs.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">
                No job positions found
              </div>
            ) : (
              filteredJobs.map(job => (
                <button
                  key={job.id}
                  onClick={() => handleSelect(job.name, job.id)}
                  className="w-full text-left px-3 py-2 hover:bg-indigo-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="text-sm text-gray-900">{job.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{job.id}</div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
