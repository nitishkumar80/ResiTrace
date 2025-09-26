import { useState } from 'react';
import { Button } from '@/components/ui/button';
import AnalyticsModal from '../AnalyticsModal';
import { BarChart3 } from 'lucide-react';

export default function AnalyticsModalExample() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-bold">Analytics Modal Demo</h1>
        <p className="text-muted-foreground">Click the button to open the analytics dashboard</p>
        
        <Button
          onClick={() => setIsModalOpen(true)}
          className="gap-2"
          data-testid="button-open-analytics"
        >
          <BarChart3 className="w-4 h-4" />
          View Analytics
        </Button>

        <AnalyticsModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
        />
      </div>
    </div>
  );
}