import { useState } from 'react';
import { UserRole } from '../App';
import { LogIn } from 'lucide-react';

interface LoginPageProps {
  onLogin: (userName: string, role: UserRole) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedRole, setSelectedRole] = useState<'manager' | 'hrbp'>('manager');

  const handleLogin = () => {
    const userName = selectedRole === 'manager' ? 'John Smith' : 'Sarah Johnson';
    onLogin(userName, selectedRole);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-gray-900 mb-2">SSO Authentication</h1>
          <p className="text-gray-600">Select your role to continue</p>
        </div>

        <div className="space-y-4 mb-6">
          <div
            onClick={() => setSelectedRole('manager')}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedRole === 'manager'
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-900">Manager</h3>
                <p className="text-gray-600 text-sm">Review and process employee positions</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedRole === 'manager'
                    ? 'border-indigo-600 bg-indigo-600'
                    : 'border-gray-300'
                }`}
              >
                {selectedRole === 'manager' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
            </div>
          </div>

          <div
            onClick={() => setSelectedRole('hrbp')}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedRole === 'hrbp'
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-gray-900">HR BP</h3>
                <p className="text-gray-600 text-sm">Review manager proposals</p>
              </div>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  selectedRole === 'hrbp'
                    ? 'border-indigo-600 bg-indigo-600'
                    : 'border-gray-300'
                }`}
              >
                {selectedRole === 'hrbp' && (
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                )}
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
