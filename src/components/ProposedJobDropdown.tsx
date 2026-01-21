import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { jobCatalog } from '../data/mockData';

interface ProposedJobDropdownProps {
  employeeId: string;
  selectedJob?: string;
  selectedJobId?: string;
  onSelect: (jobName: string, jobId: string) => void;
}

// Get first 30 positions from catalog
const proposedJobPositions = jobCatalog.slice(0, 30);

export default function ProposedJobDropdown({
  employeeId,
  selectedJob,
  selectedJobId,
  onSelect,
}: ProposedJobDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Default to first job if none selected
  useEffect(() => {
    if (!selectedJob && proposedJobPositions.length > 0) {
      onSelect(proposedJobPositions[0].name, proposedJobPositions[0].id);
    }
  }, []);

  const filteredJobs = proposedJobPositions.filter((job) =>
    job.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleSelect = (jobName: string, jobId: string) => {
    onSelect(jobName, jobId);
    setIsOpen(false);
    setSearchQuery('');
  };

  const displayedJob = selectedJob || proposedJobPositions[0]?.name || 'Select a job position';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
      >
        <span className="text-gray-900 truncate">{displayedJob}</span>
        <ChevronDown className={`w-4 h-4 text-gray-500 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-80 overflow-hidden">
          <div className="p-2 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search positions..."
                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-60 overflow-y-auto">
            {filteredJobs.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">
                No positions found
              </div>
            ) : (
              filteredJobs.map((job) => (
                <button
                  key={job.id}
                  onClick={() => handleSelect(job.name, job.id)}
                  className={`w-full text-left px-3 py-2 hover:bg-indigo-50 transition-colors text-sm ${
                    selectedJobId === job.id ? 'bg-indigo-100 text-indigo-900' : 'text-gray-900'
                  }`}
                >
                  <div>{job.name}</div>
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
