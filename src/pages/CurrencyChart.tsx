
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/components/DashboardLayout';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', EURUSD: 1.08, GBPUSD: 1.26, USDJPY: 145 },
  { name: 'Feb', EURUSD: 1.09, GBPUSD: 1.25, USDJPY: 147 },
  { name: 'Mar', EURUSD: 1.11, GBPUSD: 1.28, USDJPY: 148 },
  { name: 'Apr', EURUSD: 1.10, GBPUSD: 1.26, USDJPY: 149 },
  { name: 'May', EURUSD: 1.08, GBPUSD: 1.24, USDJPY: 152 },
  { name: 'Jun', EURUSD: 1.07, GBPUSD: 1.27, USDJPY: 149 },
];

const CurrencyChart: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Currency Chart</h1>
          <p className="text-muted-foreground">Visualize currency exchange rate trends over time</p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Exchange Rate Trends (6 Months)</CardTitle>
            <CardDescription>EUR/USD, GBP/USD, and USD/JPY exchange rates</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="EURUSD" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="GBPUSD" stroke="#82ca9d" strokeWidth={2} />
                <Line type="monotone" dataKey="USDJPY" stroke="#ffc658" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-blue-600">EUR/USD</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.0701</div>
              <div className="text-sm text-green-600">+0.23% today</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-green-600">GBP/USD</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1.2634</div>
              <div className="text-sm text-red-600">-0.15% today</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-yellow-600">USD/JPY</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">149.32</div>
              <div className="text-sm text-green-600">+0.08% today</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CurrencyChart;
