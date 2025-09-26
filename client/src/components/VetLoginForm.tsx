import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Stethoscope, Upload, FileText, Heart, Shield, Star, Award } from 'lucide-react';
import type { VetType } from '@shared/schema';

interface VetLoginFormProps {
  onSubmit: (vetType: VetType, certification: File | null) => void;
  onBack: () => void;
}

export default function VetLoginForm({ onSubmit, onBack }: VetLoginFormProps) {
  const [vetType, setVetType] = useState<VetType>('volunteer');
  const [certification, setCertification] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setCertification(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCertification(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Vet login attempt:', { vetType, certification: certification?.name });
    onSubmit(vetType, certification);
  };

  return (
    <Card className="w-full max-w-md shadow-2xl border-0 bg-gradient-to-br from-white to-blue-50 dark:from-gray-900 dark:to-blue-950">
      <CardHeader className="text-center pb-6">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mb-4 shadow-xl border-4 border-white dark:border-gray-800">
          <Stethoscope className="w-10 h-10 text-white" />
        </div>
        <div className="flex justify-center mb-3">
          <Badge className="gap-1 bg-blue-100 text-blue-700 border-blue-200">
            <Shield className="w-3 h-3" />
            Professional Care
          </Badge>
        </div>
        <CardTitle className="text-3xl font-bold text-blue-800 dark:text-blue-200">Vet Portal</CardTitle>
        <CardDescription className="text-base text-blue-600 dark:text-blue-300">
          🩺 Join our network of trusted veterinarians
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <Label className="text-sm font-medium">Service Type</Label>
            <RadioGroup 
              value={vetType} 
              onValueChange={(value) => setVetType(value as VetType)}
              className="space-y-3"
            >
              <div className="flex items-center space-x-3 p-4 rounded-lg border-2 hover-elevate transition-all duration-300 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-300">
                <RadioGroupItem value="volunteer" id="volunteer" data-testid="radio-volunteer" />
                <div className="flex items-center space-x-3 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="volunteer" className="font-bold cursor-pointer text-green-700">
                        Volunteer Vet
                      </Label>
                      <Badge variant="secondary" className="text-xs bg-green-100 text-green-700">
                        <Star className="w-3 h-3 mr-1" />
                        Community Hero
                      </Badge>
                    </div>
                    <p className="text-sm text-green-600">Serve the farming community with passion 💪</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 rounded-lg border-2 hover-elevate transition-all duration-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300">
                <RadioGroupItem value="professional" id="professional" data-testid="radio-professional" />
                <div className="flex items-center space-x-3 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center shadow-lg">
                    <Stethoscope className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="professional" className="font-bold cursor-pointer text-blue-700">
                        Professional Vet
                      </Label>
                      <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                        <Award className="w-3 h-3 mr-1" />
                        Expert Care
                      </Badge>
                    </div>
                    <p className="text-sm text-blue-600">Comprehensive veterinary services 🏆</p>
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium">Certification Proof</Label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                dragActive 
                  ? 'border-primary bg-primary/5' 
                  : 'border-muted-foreground/25 hover:border-primary/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              data-testid="dropzone-certification"
            >
              {certification ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <FileText className="w-5 h-5" />
                  <span className="text-sm font-medium">{certification.name}</span>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Upload certification</p>
                    <p className="text-xs text-muted-foreground">PDF, JPG, PNG up to 10MB</p>
                  </div>
                </div>
              )}
            </div>
            <Input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={handleFileChange}
              className="hidden"
              id="certification-upload"
            />
            <Button
              type="button"
              variant="outline"
              onClick={() => document.getElementById('certification-upload')?.click()}
              className="w-full"
              data-testid="button-browse-file"
            >
              Browse Files
            </Button>
          </div>

          <Button 
            type="submit"
            disabled={!certification}
            className="w-full"
            data-testid="button-submit-vet"
          >
            Submit Application
          </Button>
        </form>
        
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="w-full"
          data-testid="button-back"
        >
          Back to Role Selection
        </Button>
      </CardContent>
    </Card>
  );
}