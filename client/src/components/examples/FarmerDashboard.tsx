import { useState } from 'react';
import FarmerDashboard from '../FarmerDashboard';

export default function FarmerDashboardExample() {
  const [isLoggedOut, setIsLoggedOut] = useState(false);

  const handleLogout = () => {
    console.log('Farmer logged out');
    setIsLoggedOut(true);
  };

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Logged Out</h2>
          <p className="text-muted-foreground">Demo farmer has been logged out</p>
        </div>
      </div>
    );
  }

  return <FarmerDashboard phoneNumber="+91 98765 43210" onLogout={handleLogout} />;
}