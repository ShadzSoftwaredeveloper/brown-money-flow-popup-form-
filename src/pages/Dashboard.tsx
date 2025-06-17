
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import CurrencyConverter from '@/components/CurrencyConverter';
import DashboardLayout from '@/components/DashboardLayout';

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to your currency exchange dashboard</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          <CurrencyConverter />
          
          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
              <CardDescription>Your currency conversion overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Conversions</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Favorite Currency</span>
                  <span className="font-semibold">EUR</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Last Conversion</span>
                  <span className="font-semibold">USD → EUR</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>💱</span>
                <span>Live Rates</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>USD/EUR</span>
                  <span className="font-mono">0.8547</span>
                </div>
                <div className="flex justify-between">
                  <span>GBP/USD</span>
                  <span className="font-mono">1.2634</span>
                </div>
                <div className="flex justify-between">
                  <span>USD/JPY</span>
                  <span className="font-mono">149.32</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>📈</span>
                <span>Trending</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Bitcoin</span>
                  <span className="text-green-600">+5.2%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Ethereum</span>
                  <span className="text-green-600">+3.1%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Gold</span>
                  <span className="text-red-600">-1.4%</span>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>🌍</span>
                <span>Markets</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Asia</span>
                  <span className="text-green-600">Open</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Europe</span>
                  <span className="text-green-600">Open</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Americas</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
