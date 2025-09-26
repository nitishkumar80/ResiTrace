import { useState } from 'react';
import CooperativeLoginForm from '../CooperativeLoginForm';

export default function CooperativeLoginFormExample() {
  const [submittedData, setSubmittedData] = useState<{region: string; associationName: string} | null>(null);

  const handleSubmit = (region: string, associationName: string) => {
    console.log('Cooperative form submitted:', { region, associationName });
    setSubmittedData({ region, associationName });
  };

  const handleBack = () => {
    console.log('Back button clicked');
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full">
        <CooperativeLoginForm onSubmit={handleSubmit} onBack={handleBack} />
        {submittedData && (
          <div className="mt-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-center">
            <p className="text-purple-700 dark:text-purple-300">
              Demo Submission: {submittedData.associationName} from {submittedData.region}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}