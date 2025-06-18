
import React from 'react';
import CurrencyConverter from '@/components/CurrencyConverter';
import DashboardLayout from '@/components/DashboardLayout';

const CurrencyConverterPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Currency Converter</h1>
          <p className="text-muted-foreground">Convert between different currencies with real-time rates</p>
        </div>
        <CurrencyConverter />
      </div>
    </DashboardLayout>
  );
};

export default CurrencyConverterPage;
