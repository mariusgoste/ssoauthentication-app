import { useState } from "react";
import { User } from "../App";
import { LogOut, CheckCircle } from "lucide-react";
import { initialEmployees, Employee } from "../data/mockData";
import EmployeeListItem from "./EmployeeListItem";
import ProcessedItem from "./ProcessedItem";
import HRBPSelector from "./HRBPSelector";

interface ManagerDashboardProps {
  user: User;
  onLogout: () => void;
}

export default function ManagerDashboard({
  user,
  onLogout,
}: ManagerDashboardProps) {
  const [toBeProcessed, setToBeProcessed] =
    useState<Employee[]>(initialEmployees);
  const [processed, setProcessed] = useState<Employee[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedHRBP, setSelectedHRBP] =
    useState<string>("Sarah Johnson");

  const handleMarkAllAsProcessed = () => {
    const itemsToProcess = toBeProcessed.filter(
      (emp) => emp.selectedOption,
    );
    if (itemsToProcess.length === 0) return;

    // Check if any items have feedback errors
    const hasErrors = itemsToProcess.some(
      (emp) => emp.feedbackRequired && !emp.feedbackText?.trim()
    );
    
    if (hasErrors) {
      alert('Please fill in the required feedback for all selected items before processing.');
      return;
    }

    setShowConfirm(true);
  };

  const confirmProcessAll = () => {
    const itemsToProcess = toBeProcessed.filter(
      (emp) => emp.selectedOption,
    );
    const processedItems = itemsToProcess.map((emp) => ({
      ...emp,
      processedBy: user.name,
    }));

    setToBeProcessed(
      toBeProcessed.filter((emp) => !emp.selectedOption),
    );
    setProcessed([...processed, ...processedItems]);
    setShowConfirm(false);
  };

  const handleRollback = (employeeId: string) => {
    const employee = processed.find(
      (emp) => emp.id === employeeId,
    );
    if (employee) {
      setProcessed(
        processed.filter((emp) => emp.id !== employeeId),
      );
      setToBeProcessed([...toBeProcessed, employee]);
    }
  };

  const handleSelectionChange = (
    employeeId: string,
    selectedOption: Employee["selectedOption"],
    catalogSelection?: string,
    catalogSelectionId?: string,
    feedbackText?: string,
    feedbackRequired?: boolean
  ) => {
    setToBeProcessed(
      toBeProcessed.map((emp) =>
        emp.id === employeeId
          ? {
              ...emp,
              selectedOption,
              selectedProposedJobName: catalogSelection,
              selectedProposedJobId: catalogSelectionId,
              feedbackText,
              feedbackRequired,
              feedbackError: feedbackRequired && !feedbackText?.trim(),
            }
          : emp,
      ),
    );
  };

  const checkedCount = toBeProcessed.filter(
    (emp) => emp.selectedOption,
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-gray-900">
                Manager Dashboard
              </h1>
              <div className="flex items-center gap-4 mt-1">
                <p className="text-gray-600 text-sm">
                  Welcome, {user.name}
                </p>
                <HRBPSelector
                  selectedHRBP={selectedHRBP}
                  onSelect={(hrbp) =>
                    setSelectedHRBP(hrbp.name)
                  }
                />
              </div>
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
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-gray-900">
                    Employee list
                  </h2>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 text-sm">
                      Manager:
                    </span>
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                      {user.name}
                    </span>
                    <span className="ml-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {toBeProcessed.length} items
                    </span>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="text-gray-900 mb-2">
                    Instructions
                  </h3>
                  <div className="text-gray-700 text-sm space-y-2">
                    <p>
                      Review each employee's current job position and select the appropriate proposed job from the dropdown.
                    </p>
                    <p>
                      For employees without deprecated positions (no exclamation mark), you can check "No job changes are required" if the current position is correct.
                    </p>
                    <p>
                      Use the feedback section to provide additional comments. If you check "Feedback Required", you must enter feedback text before processing.
                    </p>
                    <p>
                      Select the appropriate option for each employee, then click "Mark as Processed" to submit.
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-gray-200">
                {toBeProcessed.map((employee) => (
                  <EmployeeListItem
                    key={employee.id}
                    employee={employee}
                    onSelectionChange={handleSelectionChange}
                  />
                ))}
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
                  processed.map((employee) => (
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
      {checkedCount > 0 && (
        <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
          <button
            onClick={handleMarkAllAsProcessed}
            className="flex items-center gap-3 px-6 py-4 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-all hover:scale-105"
          >
            <CheckCircle className="w-5 h-5" />
            <span>Mark as Processed ({checkedCount})</span>
          </button>
        </div>
      )}

      {/* Confirmation Popup */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
            <h3 className="text-gray-900 mb-4">
              Confirm Processing
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to mark{" "}
              <strong>
                {checkedCount} employee
                {checkedCount > 1 ? "s" : ""}
              </strong>{" "}
              as processed?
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