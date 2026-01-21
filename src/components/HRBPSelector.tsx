import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, User } from 'lucide-react';

interface HRBP {
  id: string;
  name: string;
  email: string;
  department?: string;
}

const hrbpList: HRBP[] = [
  { id: 'HRBP-001', name: 'Sarah Johnson', email: 'sarah.johnson@company.com', department: 'Engineering & Product' },
  { id: 'HRBP-002', name: 'Michael Chen', email: 'michael.chen@company.com', department: 'Engineering' },
  { id: 'HRBP-003', name: 'Emily Rodriguez', email: 'emily.rodriguez@company.com', department: 'Product & Design' },
  { id: 'HRBP-004', name: 'David Thompson', email: 'david.thompson@company.com', department: 'Infrastructure' },
  { id: 'HRBP-005', name: 'Lisa Anderson', email: 'lisa.anderson@company.com', department: 'Data & Analytics' },
  { id: 'HRBP-006', name: 'James Wilson', email: 'james.wilson@company.com', department: 'Security' },
  { id: 'HRBP-007', name: 'Maria Garcia', email: 'maria.garcia@company.com', department: 'Operations' },
  { id: 'HRBP-008', name: 'Robert Lee', email: 'robert.lee@company.com', department: 'Sales & Marketing' }
];

interface HRBPSelectorProps {
  selectedHRBP?: string;
  onSelect: (hrbp: HRBP) => void;
}

export default function HRBPSelector({ selectedHRBP, onSelect }: HRBPSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchQuery('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredHRBPs = hrbpList.filter(hrbp =>
    hrbp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hrbp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    hrbp.department?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (hrbp: HRBP) => {
    onSelect(hrbp);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-2">
        <span className="text-gray-600 text-sm">Allocated HR BP:</span>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
        >
          <User className="w-4 h-4 text-gray-500" />
          <span className="text-gray-700">
            {selectedHRBP || 'Select HR BP'}
          </span>
          <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-xl z-50 w-80">
          <div className="p-3 border-b border-gray-200">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search HR BP by name, email, or department..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                autoFocus
              />
            </div>
          </div>

          <div className="max-h-80 overflow-y-auto">
            {filteredHRBPs.length === 0 ? (
              <div className="p-4 text-center text-gray-500 text-sm">
                No HR BP found
              </div>
            ) : (
              filteredHRBPs.map(hrbp => (
                <button
                  key={hrbp.id}
                  onClick={() => handleSelect(hrbp)}
                  className="w-full text-left px-4 py-3 hover:bg-indigo-50 transition-colors border-b border-gray-100 last:border-b-0"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-indigo-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-gray-900 truncate">{hrbp.name}</div>
                      <div className="text-xs text-gray-500 truncate mt-0.5">{hrbp.email}</div>
                      {hrbp.department && (
                        <div className="text-xs text-indigo-600 mt-1">{hrbp.department}</div>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
