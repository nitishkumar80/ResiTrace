import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BarChart3, TrendingUp, Map, X } from 'lucide-react';

interface AnalyticsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Mock AMU data for demonstration
const timeSeriesData = [
  { month: 'Jan 2024', amuUsage: 45, region: 'National' },
  { month: 'Feb 2024', amuUsage: 52, region: 'National' },
  { month: 'Mar 2024', amuUsage: 48, region: 'National' },
  { month: 'Apr 2024', amuUsage: 61, region: 'National' },
  { month: 'May 2024', amuUsage: 55, region: 'National' },
  { month: 'Jun 2024', amuUsage: 67, region: 'National' },
  { month: 'Jul 2024', amuUsage: 71, region: 'National' },
  { month: 'Aug 2024', amuUsage: 69, region: 'National' },
  { month: 'Sep 2024', amuUsage: 74, region: 'National' },
];

const regionalData = [
  { region: 'Punjab', amuUsage: 89, compliance: 78 },
  { region: 'Maharashtra', amuUsage: 76, compliance: 82 },
  { region: 'Gujarat', amuUsage: 68, compliance: 85 },
  { region: 'Tamil Nadu', amuUsage: 72, compliance: 79 },
  { region: 'Karnataka', amuUsage: 65, compliance: 88 },
  { region: 'Haryana', amuUsage: 81, compliance: 74 },
];

export default function AnalyticsModal({ isOpen, onClose }: AnalyticsModalProps) {
  const [activeTab, setActiveTab] = useState<'trends' | 'regional' | 'map'>('trends');

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-2xl flex items-center gap-2">
                <BarChart3 className="w-6 h-6 text-primary" />
                AMU Analytics Dashboard
              </DialogTitle>
              <DialogDescription>
                Antimicrobial Usage trends and regional insights
              </DialogDescription>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onClose}
              data-testid="button-close-analytics"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        {/* Tab Navigation */}
        <div className="flex space-x-1 border-b">
          <Button
            variant={activeTab === 'trends' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('trends')}
            className="rounded-b-none"
            data-testid="tab-trends"
          >
            <TrendingUp className="w-4 h-4 mr-2" />
            Trends
          </Button>
          <Button
            variant={activeTab === 'regional' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('regional')}
            className="rounded-b-none"
            data-testid="tab-regional"
          >
            <BarChart3 className="w-4 h-4 mr-2" />
            Regional
          </Button>
          <Button
            variant={activeTab === 'map' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveTab('map')}
            className="rounded-b-none"
            data-testid="tab-map"
          >
            <Map className="w-4 h-4 mr-2" />
            Map
          </Button>
        </div>

        <div className="space-y-6 mt-4">
          {activeTab === 'trends' && (
            <Card>
              <CardHeader>
                <CardTitle>AMU Usage Trends Over Time</CardTitle>
                <CardDescription>
                  National antimicrobial usage patterns (units per 1000 animals)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="month" 
                        tick={{ fontSize: 12 }}
                        angle={-45}
                        textAnchor="end"
                        height={80}
                      />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="amuUsage" 
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={3}
                        name="AMU Usage"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">74</p>
                    <p className="text-xs text-muted-foreground">Current Usage</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">+8.2%</p>
                    <p className="text-xs text-muted-foreground">Monthly Growth</p>
                  </div>
                  <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">62.1</p>
                    <p className="text-xs text-muted-foreground">Avg Usage</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">6</p>
                    <p className="text-xs text-muted-foreground">Regions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'regional' && (
            <Card>
              <CardHeader>
                <CardTitle>Regional AMU Comparison</CardTitle>
                <CardDescription>
                  AMU usage and compliance rates by state
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={regionalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="region" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip />
                      <Legend />
                      <Bar 
                        dataKey="amuUsage" 
                        fill="hsl(var(--chart-1))" 
                        name="AMU Usage"
                        radius={[2, 2, 0, 0]}
                      />
                      <Bar 
                        dataKey="compliance" 
                        fill="hsl(var(--chart-5))" 
                        name="Compliance %"
                        radius={[2, 2, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'map' && (
            <Card>
              <CardHeader>
                <CardTitle>Interactive India Map</CardTitle>
                <CardDescription>
                  Regional AMU visualization across India
                </CardDescription>
              </CardHeader>
              <CardContent className="h-80 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    <Map className="w-12 h-12 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">Interactive Map Coming Soon</h3>
                    <p className="text-muted-foreground max-w-md mx-auto text-sm">
                      Advanced geographic visualization of AMU data across Indian states 
                      with interactive region selection and detailed insights.
                    </p>
                  </div>
                  <div className="flex justify-center space-x-2 mt-4">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <Button onClick={onClose} data-testid="button-close-modal">
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}