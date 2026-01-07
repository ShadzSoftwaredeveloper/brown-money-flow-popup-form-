
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/components/DashboardLayout';

const CurrencyRates: React.FC = () => {
  
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Currency Rates</h1>
          <p className="text-muted-foreground">View current exchange rates for major currencies</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>USD Base Rates</CardTitle>
              <CardDescription>1 USD equals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>EUR</span>
                  <span className="font-mono">0.8547</span>
                </div>
                <div className="flex justify-between">
                  <span>GBP</span>
                  <span className="font-mono">0.7912</span>
                </div>
                <div className="flex justify-between">
                  <span>JPY</span>
                  <span className="font-mono">149.32</span>
                </div>
                <div className="flex justify-between">
                  <span>CAD</span>
                  <span className="font-mono">1.3845</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>EUR Base Rates</CardTitle>
              <CardDescription>1 EUR equals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>USD</span>
                  <span className="font-mono">1.1701</span>
                </div>
                <div className="flex justify-between">
                  <span>GBP</span>
                  <span className="font-mono">0.9257</span>
                </div>
                <div className="flex justify-between">
                  <span>JPY</span>
                  <span className="font-mono">174.73</span>
                </div>
                <div className="flex justify-between">
                  <span>CHF</span>
                  <span className="font-mono">1.0432</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>GBP Base Rates</CardTitle>
              <CardDescription>1 GBP equals</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>USD</span>
                  <span className="font-mono">1.2634</span>
                </div>
                <div className="flex justify-between">
                  <span>EUR</span>
                  <span className="font-mono">1.0802</span>
                </div>
                <div className="flex justify-between">
                  <span>JPY</span>
                  <span className="font-mono">188.73</span>
                </div>
                <div className="flex justify-between">
                  <span>AUD</span>
                  <span className="font-mono">1.9421</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CurrencyRates;
