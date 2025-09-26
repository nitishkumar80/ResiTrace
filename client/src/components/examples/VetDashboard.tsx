import { useState } from 'react';
import VetDashboard from '../VetDashboard';
import type { VetType } from '@shared/schema';

export default function VetDashboardExample() {
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [vetType] = useState<VetType>('professional');

  const handleLogout = () => {
    console.log('Vet logged out');
    setIsLoggedOut(true);
  };

  if (isLoggedOut) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-bold mb-2">Logged Out</h2>
          <p className="text-muted-foreground">Demo veterinarian has been logged out</p>
        </div>
      </div>
    );
  }

  return (
    <VetDashboard 
      vetType={vetType} 
      certificationFile="vet-certificate.pdf"
      onLogout={handleLogout} 
    />
  );
}