import { useState } from 'react';
import LoginPage from './components/LoginPage';
import ManagerDashboard from './components/ManagerDashboard';
import HRBPDashboard from './components/HRBPDashboard';

export type UserRole = 'manager' | 'hrbp' | null;

export interface User {
  name: string;
  role: UserRole;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userName: string, role: UserRole) => {
    setUser({ name: userName, role });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {user.role === 'manager' ? (
        <ManagerDashboard user={user} onLogout={handleLogout} />
      ) : (
        <HRBPDashboard user={user} onLogout={handleLogout} />
      )}
    </div>
  );
}
