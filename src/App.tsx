import React, { useState } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { BrandForm } from './components/BrandForm';
import { GuidelineOutput } from './components/GuidelineOutput';
import type { BrandGuidelinesRequest, BrandGuidelinesResponse } from './types';
import { RotateCcw } from 'lucide-react';
import { Button } from './components/ui/Button';

// Ensure this URL is updated to your actual n8n Webhook URL

const WEBHOOK_URL = "https://n8n.ianman.com/webhook/brand-guidelines";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [guidelines, setGuidelines] = useState<BrandGuidelinesResponse | null>(null);

  const generateBrandGuidelines = async (payload: BrandGuidelinesRequest) => {
    setIsLoading(true);

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Failed to communicate with n8n webhook');
      }

      const jsonResponse = await response.json();
      // Handle case where n8n returns an array with the object inside
      const data: BrandGuidelinesResponse = Array.isArray(jsonResponse) ? jsonResponse[0] : jsonResponse;

      setGuidelines(data);
      toast.success('Guidelines generated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('An error occurred while generating guidelines. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to reset the form and output?")) {
      setGuidelines(null);
      // We will reload the page for a full clean reset to clear form state since it's internal to BrandForm
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img
              src="https://www.essnps.com/wp-content/uploads/2025/07/ESSNPS%C2%AE.svg"
              alt="ESSNPS Logo"
              className="h-10 w-auto object-contain"
            />
            <div className="h-6 w-px bg-gray-300 hidden sm:block"></div>
            <h1 className="text-xl font-semibold text-gray-900 tracking-tight hidden sm:block">
              Brand Voice <span className="font-light text-gray-500">Generator</span>
            </h1>
          </div>
          <div className="flex items-center space-x-6">
            <a
              href="mailto:rfq@essnps.com"
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors hidden sm:block"
            >
              rfq@essnps.com
            </a>
            <Button variant="ghost" size="sm" onClick={handleReset} className="text-gray-500 hover:text-gray-900">
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Left Panel (Form) */}
          <div className="w-full lg:w-[45%] shrink-0">
            <BrandForm onSubmit={generateBrandGuidelines} isLoading={isLoading} />
          </div>

          {/* Right Panel (Output) */}
          <div className="w-full lg:w-[55%] sticky top-24">
            <GuidelineOutput data={guidelines} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
