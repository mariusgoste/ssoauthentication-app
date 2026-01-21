import { useState, useEffect } from 'react';
import { User } from '../App';
import { LogOut, CheckCircle } from 'lucide-react';
import { Employee } from '../data/mockData';
import ProcessedItem from './ProcessedItem';

interface HRBPDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function HRBPDashboard({ user, onLogout }: HRBPDashboardProps) {
  const [proposedItems, setProposedItems] = useState<Employee[]>([]);
  const [processed, setProcessed] = useState<Employee[]>([]);
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [showConfirm, setShowConfirm] = useState(false);

  useEffect(() => {
    // In a real app, this would fetch items from the backend that were marked by managers
    // For now, we'll simulate with some mock data
    const mockProposedItems: Employee[] = [
      {
        id: 'EMP-001',
        name: 'Alice Johnson',
        currentJobName: 'Junior Developer',
        currentJobId: 'JOB-OLD-001',
        currentJobDescription: 'Legacy entry-level development position with basic programming responsibilities and limited technical scope',
        proposedJobName: 'Software Engineer I',
        proposedJobId: 'JOB-001',
        proposedJobDescription: 'Entry-level software development position with modern tech stack, collaborative development practices, and comprehensive onboarding program',
        processedBy: 'John Smith',
        department: 'Engineering',
        selectedOption: 'proposed'
      },
      {
        id: 'EMP-002',
        name: 'Bob Williams',
        currentJobName: 'Software Engineer II',
        currentJobId: 'JOB-002',
        currentJobDescription: 'Mid-level software development position focused on feature implementation, code reviews, and technical documentation',
        catalogSelection: 'Senior Software Engineer',
        catalogSelectionId: 'JOB-004',
        processedBy: 'John Smith',
        department: 'Engineering',
        selectedOption: 'catalog'
      },
      {
        id: 'EMP-004',
        name: 'David Brown',
        currentJobName: 'Product Analyst',
        currentJobId: 'JOB-OLD-002',
        currentJobDescription: 'Outdated product analysis role with limited strategic input and primarily reactive data analysis responsibilities',
        proposedJobName: 'Product Manager I',
        proposedJobId: 'JOB-011',
        proposedJobDescription: 'Entry-level product management position with roadmap planning, stakeholder management, and cross-functional team leadership',
        processedBy: 'Emily Chen',
        department: 'Product',
        selectedOption: 'proposed'
      },
      {
        id: 'EMP-006',
        name: 'Frank Wilson',
        currentJobName: 'QA Engineer II',
        currentJobId: 'JOB-027',
        currentJobDescription: 'Mid-level quality assurance position including test automation, regression testing, and quality metrics tracking',
        proposedJobName: 'Senior QA Engineer',
        proposedJobId: 'JOB-028',
        proposedJobDescription: 'Senior quality assurance position with test strategy development, automation framework design, and QA process optimization',
        processedBy: 'John Smith',
        department: 'Engineering',
        selectedOption: 'proposed'
      },
      {
        id: 'EMP-008',
        name: 'Henry Taylor',
        currentJobName: 'DevOps Specialist',
        currentJobId: 'JOB-OLD-003',
        currentJobDescription: 'Deprecated DevOps role with outdated tooling and limited cloud infrastructure experience',
        catalogSelection: 'DevOps Engineer II',
        catalogSelectionId: 'JOB-031',
        processedBy: 'Michael Rodriguez',
        department: 'Infrastructure',
        selectedOption: 'catalog'
      },
      {
        id: 'EMP-013',
        name: 'Maya Patel',
        currentJobName: 'Security Engineer I',
        currentJobId: 'JOB-035',
        currentJobDescription: 'Entry-level security engineering position including vulnerability assessment, security monitoring, and incident response',
        proposedJobName: 'Security Engineer II',
        proposedJobId: 'JOB-036',
        proposedJobDescription: 'Mid-level security engineering position with threat modeling, security architecture design, and compliance management',
        processedBy: 'Michael Rodriguez',
        department: 'Infrastructure',
        selectedOption: 'proposed'
      },
      {
        id: 'EMP-016',
        name: 'Rachel Green',
        currentJobName: 'UX Designer II',
        currentJobId: 'JOB-017',
        currentJobDescription: 'Mid-level UX design position with user research, interaction design, and usability testing responsibilities',
        catalogSelection: 'Senior UX Designer',
        catalogSelectionId: 'JOB-018',
        processedBy: 'Sarah Williams',
        department: 'Design',
        selectedOption: 'catalog'
      }
    ];
    setProposedItems(mockProposedItems);
  }, []);

  const handleMarkAsProcessed = (employeeId: string) => {
    const employee = proposedItems.find(emp => emp.id === employeeId);
    if (employee) {
      setProposedItems(proposedItems.filter(emp => emp.id !== employeeId));
      setProcessed([...processed, employee]);
    }
  };

  const handleRollback = (employeeId: string) => {
    const employee = processed.find(emp => emp.id === employeeId);
    if (employee) {
      setProcessed(processed.filter(emp => emp.id !== employeeId));
      setProposedItems([...proposedItems, employee]);
    }
  };

  const handleCheckboxChange = (employeeId: string) => {
    const newCheckedItems = new Set(checkedItems);
    if (newCheckedItems.has(employeeId)) {
      newCheckedItems.delete(employeeId);
    } else {
      newCheckedItems.add(employeeId);
    }
    setCheckedItems(newCheckedItems);
  };

  const handleMarkAllAsProcessed = () => {
    if (checkedItems.size > 0) {
      setShowConfirm(true);
    }
  };

  const confirmProcessAll = () => {
    const newProcessed = [...processed];
    const newProposedItems = [...proposedItems];
    checkedItems.forEach(employeeId => {
      const employee = newProposedItems.find(emp => emp.id === employeeId);
      if (employee) {
        newProcessed.push(employee);
        newProposedItems.splice(newProposedItems.indexOf(employee), 1);
      }
    });
    setProcessed(newProcessed);
    setProposedItems(newProposedItems);
    setCheckedItems(new Set());
    setShowConfirm(false);
  };

  const cancelMarkAllAsProcessed = () => {
    setShowConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">HR BP Dashboard</h1>
              <p className="text-gray-600 text-sm mt-1">Welcome, {user.name}</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* To Be Processed - 2/3 */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-gray-900">Manager Proposals</h2>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                    {proposedItems.length} items
                  </span>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {proposedItems.length === 0 ? (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    No manager proposals pending
                  </div>
                ) : (
                  proposedItems.map(employee => (
                    <div key={employee.id} className="p-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 pt-1">
                          <input
                            type="checkbox"
                            id={`check-${employee.id}`}
                            checked={checkedItems.has(employee.id)}
                            onChange={() => handleCheckboxChange(employee.id)}
                            className="w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <div className="mb-4">
                            <h3 className="text-gray-900">{employee.name}</h3>
                            <div className="mt-2 text-sm text-gray-500">
                              Proposed by manager: <span className="text-indigo-600">{employee.processedBy}</span>
                              {employee.department && (
                                <span className="ml-2 px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs">
                                  {employee.department}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-sm text-gray-500 mb-1">Current Job</div>
                              <div className="text-sm text-gray-900">{employee.currentJobName}</div>
                              <div className="text-xs text-gray-500">{employee.currentJobId}</div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-500 mb-1">Proposed Change</div>
                              <div className="text-sm text-gray-900">
                                {employee.selectedOption === 'proposed' 
                                  ? employee.proposedJobName 
                                  : employee.catalogSelection}
                              </div>
                              <div className="text-xs text-gray-500">
                                {employee.selectedOption === 'proposed' 
                                  ? employee.proposedJobId 
                                  : employee.catalogSelectionId}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Processed - 1/3 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-gray-900">Processed</h2>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {processed.length} items
                  </span>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {processed.length === 0 ? (
                  <div className="p-6 text-center text-gray-500 text-sm">
                    No processed items yet
                  </div>
                ) : (
                  processed.map(employee => (
                    <ProcessedItem 
                      key={employee.id} 
                      employee={employee}
                      onRollback={handleRollback}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Mark as Processed Button */}
      {checkedItems.size > 0 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
          <button
            onClick={handleMarkAllAsProcessed}
            className="flex items-center gap-3 px-6 py-4 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-105"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Mark as Processed ({checkedItems.size})</span>
          </button>
        </div>
      )}

      {/* Confirmation Popup */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
            <h3 className="text-gray-900 mb-4">Confirm Processing</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to mark <strong>{checkedItems.size} proposal{checkedItems.size > 1 ? 's' : ''}</strong> as processed?
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmProcessAll}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}