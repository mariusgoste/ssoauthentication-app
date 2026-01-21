import { Employee } from '../data/mockData';
import { Undo2 } from 'lucide-react';

interface ProcessedItemProps {
  employee: Employee;
  onRollback: (employeeId: string) => void;
}

export default function ProcessedItem({ employee, onRollback }: ProcessedItemProps) {
  const getPositionInfo = () => {
    if (employee.selectedOption === 'noChange') {
      return {
        name: employee.currentJobName,
        id: employee.currentJobId,
        label: 'No changes'
      };
    } else if (employee.selectedProposedJobName) {
      return {
        name: employee.selectedProposedJobName,
        id: employee.selectedProposedJobId,
        label: 'Proposed Job'
      };
    } else {
      return {
        name: employee.currentJobName,
        id: employee.currentJobId,
        label: 'Current Job'
      };
    }
  };

  const positionInfo = getPositionInfo();

  return (
    <div className="p-4 hover:bg-gray-50 transition-colors group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="text-gray-900 mb-1">{employee.name}</div>
          <div className="text-xs text-gray-500 mb-1">{positionInfo.label}</div>
          <div className="text-sm text-gray-600">{positionInfo.name}</div>
          <div className="text-xs text-gray-500 mt-1">{positionInfo.id}</div>
          {employee.feedbackText && (
            <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-gray-700">
              <span className="text-gray-500">Feedback:</span> {employee.feedbackText}
            </div>
          )}
        </div>
        <button
          onClick={() => onRollback(employee.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
          title="Rollback"
        >
          <Undo2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}