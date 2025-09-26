import { useState } from 'react';
import CooperativeDashboard from '../CooperativeDashboard';

export default function CooperativeDashboardExample() {
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const handleLogout = () => {
    console.log('Cooperative logged out');
    setIsLoggedOut(true);
  };

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Logged Out</h2>
          <p className="text-muted-foreground">Demo cooperative has been logged out</p>
        </div>
      </div>
    );
  }

  return (
    <CooperativeDashboard 
      region="Maharashtra"
      associationName="Maharashtra Dairy Cooperative Union"
      onLogout={handleLogout}
    />
  );
}