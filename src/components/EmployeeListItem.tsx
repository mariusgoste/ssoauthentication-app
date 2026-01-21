import { useState } from 'react';
import { Employee } from '../data/mockData';
import { AlertCircle } from 'lucide-react';
import Tooltip from './Tooltip';
import JobTooltip from './JobTooltip';
import ProposedJobDropdown from './ProposedJobDropdown';

interface EmployeeListItemProps {
  employee: Employee;
  onSelectionChange: (
    employeeId: string, 
    selectedOption: Employee['selectedOption'], 
    catalogSelection?: string, 
    catalogSelectionId?: string,
    feedbackText?: string,
    feedbackRequired?: boolean
  ) => void;
}

export default function EmployeeListItem({ employee, onSelectionChange }: EmployeeListItemProps) {
  const [selectedCheckbox, setSelectedCheckbox] = useState<'proposed' | 'catalog' | 'noChange' | null>(employee.selectedOption || null);
  const [feedbackText, setFeedbackText] = useState(employee.feedbackText || '');
  const [feedbackRequired, setFeedbackRequired] = useState(employee.feedbackRequired || false);
  const [showFeedbackError, setShowFeedbackError] = useState(false);

  const handleCheckboxChange = (option: 'proposed' | 'catalog' | 'noChange') => {
    const newSelection = selectedCheckbox === option ? null : option;
    setSelectedCheckbox(newSelection);
    onSelectionChange(employee.id, newSelection || undefined, undefined, undefined, feedbackText, feedbackRequired);
  };

  const handleProposedJobSelection = (jobName: string, jobId: string) => {
    onSelectionChange(employee.id, selectedCheckbox || undefined, jobName, jobId, feedbackText, feedbackRequired);
  };

  const handleFeedbackTextChange = (text: string) => {
    setFeedbackText(text);
    if (feedbackRequired && text.trim()) {
      setShowFeedbackError(false);
    }
    onSelectionChange(employee.id, selectedCheckbox || undefined, employee.selectedProposedJobName, employee.selectedProposedJobId, text, feedbackRequired);
  };

  const handleFeedbackRequiredChange = (required: boolean) => {
    setFeedbackRequired(required);
    
    // Validate feedback text when checkbox is checked
    if (required && !feedbackText.trim()) {
      setShowFeedbackError(true);
    } else {
      setShowFeedbackError(false);
    }
    
    onSelectionChange(employee.id, selectedCheckbox || undefined, employee.selectedProposedJobName, employee.selectedProposedJobId, feedbackText, required);
  };

  return (
    <div className="p-6 hover:bg-gray-50 transition-colors relative">
      <div className="flex items-start justify-between gap-4">
        {/* Left: Employee Name */}
        <div className="flex-shrink-0 w-48">
          <h3 className="text-gray-900">{employee.name}</h3>
          {employee.isDeprecated && (
            <div className="mt-2 flex items-center gap-2">
              <Tooltip content="This position is no longer in the catalog">
                <div className="animate-pulse">
                  <AlertCircle className="w-5 h-5 text-red-500" />
                </div>
              </Tooltip>
            </div>
          )}
        </div>

        {/* Middle: Current Job */}
        <div className="flex-1">
          <div className="text-sm text-gray-500 mb-1">Current Job</div>
          <JobTooltip
            jobName={employee.currentJobName}
            jobId={employee.currentJobId}
            jobHeadline={employee.currentJobHeadline}
            jobDescription={employee.currentJobDescription}
          >
            <div className="cursor-help">
              <div className="text-gray-900 hover:text-indigo-600 transition-colors">{employee.currentJobName}</div>
              <div className="text-sm text-gray-500">ID: {employee.currentJobId}</div>
            </div>
          </JobTooltip>
        </div>

        {/* Right: Options */}
        <div className="flex-1 space-y-3">
          {/* Proposed Job Dropdown - Mandatory for all */}
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id={`proposed-${employee.id}`}
              checked={selectedCheckbox === 'proposed'}
              onChange={() => handleCheckboxChange('proposed')}
              className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
            />
            <div className="flex-1">
              <label htmlFor={`proposed-${employee.id}`} className="block text-sm text-gray-700 mb-2 cursor-pointer">
                Proposed Job <span className="text-red-500">*</span>
              </label>
              <ProposedJobDropdown
                employeeId={employee.id}
                selectedJob={employee.selectedProposedJobName}
                selectedJobId={employee.selectedProposedJobId}
                onSelect={handleProposedJobSelection}
              />
            </div>
          </div>

          {/* No Changes Checkbox - Only show if not deprecated */}
          {!employee.isDeprecated && (
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id={`nochange-${employee.id}`}
                checked={selectedCheckbox === 'noChange'}
                onChange={() => handleCheckboxChange('noChange')}
                className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <label htmlFor={`nochange-${employee.id}`} className="flex-1 cursor-pointer">
                <span className="text-sm text-gray-700">No job changes are required</span>
              </label>
            </div>
          )}

          {/* Feedback Section */}
          <div className="space-y-2 pt-2 border-t border-gray-200">
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id={`feedback-required-${employee.id}`}
                checked={feedbackRequired}
                onChange={(e) => handleFeedbackRequiredChange(e.target.checked)}
                className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <label htmlFor={`feedback-required-${employee.id}`} className="flex-1 cursor-pointer">
                <span className="text-sm text-gray-700">Feedback Required</span>
              </label>
            </div>
            
            <div>
              <textarea
                value={feedbackText}
                onChange={(e) => handleFeedbackTextChange(e.target.value)}
                placeholder="Enter your feedback here..."
                rows={3}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  showFeedbackError ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {showFeedbackError && (
                <p className="mt-1 text-sm text-red-600">
                  Feedback text is required when feedback checkbox is selected
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}