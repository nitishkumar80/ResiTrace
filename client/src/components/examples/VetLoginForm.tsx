import { useState } from 'react';
import VetLoginForm from '../VetLoginForm';
import type { VetType } from '@shared/schema';

export default function VetLoginFormExample() {
  const [submittedData, setSubmittedData] = useState<{vetType: VetType; fileName?: string} | null>(null);

  const handleSubmit = (vetType: VetType, certification: File | null) => {
    console.log('Vet form submitted:', { vetType, certification: certification?.name });
    setSubmittedData({ 
      vetType, 
      fileName: certification?.name 
    });
  };

  const handleBack = () => {
    console.log('Back button clicked');
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full">
        <VetLoginForm onSubmit={handleSubmit} onBack={handleBack} />
        {submittedData && (
          <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-center">
            <p className="text-blue-700 dark:text-blue-300">
              Demo Submission: {submittedData.vetType} vet
              {submittedData.fileName && ` with file: ${submittedData.fileName}`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}