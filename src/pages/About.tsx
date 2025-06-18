
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import DashboardLayout from '@/components/DashboardLayout';

const About: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">About CurrencyExchange</h1>
          <p className="text-muted-foreground">Learn more about our currency exchange platform</p>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              CurrencyExchange is dedicated to providing accurate, real-time currency conversion services 
              to help you make informed financial decisions. Whether you're traveling, investing, or 
              conducting international business, we're here to help you navigate the world of currencies.
            </p>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Real-time exchange rates</li>
                <li>• Historical rate charts</li>
                <li>• Multiple currency support</li>
                <li>• User-friendly interface</li>
                <li>• Mobile responsive design</li>
              </ul>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Data Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Our exchange rates are sourced from reliable financial institutions and 
                updated regularly to ensure accuracy and reliability for all your currency 
                conversion needs.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
            <CardDescription>Get in touch with our team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p><strong>Email:</strong> support@currencyexchange.com</p>
              <p><strong>Phone:</strong> +1 (555) 123-4567</p>
              <p><strong>Address:</strong> 123 Finance Street, Money City, FC 12345</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default About;
