import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { Label } from './ui/Label';
import type { BrandGuidelinesRequest } from '../types';
import { Loader2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { cn } from '../lib/utils';

interface BrandFormProps {
  onSubmit: (data: BrandGuidelinesRequest) => void;
  isLoading: boolean;
}

const PERSONALITY_TRAITS = [
  'Professional',
  'Reliable',
  'Technical',
  'Innovative',
  'Trustworthy',
];

const INDUSTRIES = [
  'Heavy Industries',
  'Discrete Manufacturing',
  'Oil & Gas',
  'Melting, Heating & Welding Industry',
  'Pipe Manufacturing, Cutting/Shearing',
  'Material Handling',
  'Food & Pharma',
  'Special Purpose Machinery',
];

const COMMUNICATION_TONES = [
  'Formal',
  'Professional',
  'Consultative',
  'Technical',
  'Friendly',
];

export function BrandForm({ onSubmit, isLoading }: BrandFormProps) {
  const [formData, setFormData] = useState<BrandGuidelinesRequest>({
    company_name: 'ESSNPS',
    industry: 'Heavy Industries',
    target_audience: 'Global manufacturing companies, EPC contractors, and OEMs looking for reliable sourcing and detail engineering services.',
    brand_personality: ['Professional', 'Reliable', 'Technical'],
    communication_tone: 'Consultative',
    core_values: 'Quality Assurance, Reliability, Innovation, and Client Success.',
    preferred_keywords: 'Global Sourcing, Detail Engineering, Procurement, Supply Chain, Quality Control',
    avoid_words: 'Cheap, Budget, Quick-fix, Unreliable',
    brand_description: 'ESSNPS is a trusted engineering and procurement services partner offering comprehensive solutions from global sourcing to detail engineering across B2B sectors.',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof BrandGuidelinesRequest, string>>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name as keyof BrandGuidelinesRequest]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const togglePersonality = (trait: string) => {
    setFormData(prev => {
      const isSelected = prev.brand_personality.includes(trait);
      const newTraits = isSelected
        ? prev.brand_personality.filter(t => t !== trait)
        : [...prev.brand_personality, trait];
      
      if (errors.brand_personality && newTraits.length > 0) {
        setErrors(prevErrors => ({ ...prevErrors, brand_personality: undefined }));
      }
      return { ...prev, brand_personality: newTraits };
    });
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof BrandGuidelinesRequest, string>> = {};
    if (!formData.company_name.trim()) newErrors.company_name = 'Company Name is required';
    if (!formData.industry.trim()) newErrors.industry = 'Industry is required';
    if (!formData.target_audience.trim()) newErrors.target_audience = 'Target Audience is required';
    if (formData.brand_personality.length === 0) newErrors.brand_personality = 'Select at least one personality trait';
    if (!formData.communication_tone) newErrors.communication_tone = 'Communication Tone is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error('Please fill in all required fields');
      return false;
    }
    return true;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:p-8 w-full max-w-2xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-900">Brand Information</h2>
        <p className="text-sm text-gray-500 mt-1">Provide details about your brand to generate tailored guidelines.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="company_name">Company Name <span className="text-red-500">*</span></Label>
            <Input
              id="company_name"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              placeholder="e.g. Acme Corp"
              className={errors.company_name ? 'border-red-500' : ''}
            />
            {errors.company_name && <p className="text-xs text-red-500">{errors.company_name}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry <span className="text-red-500">*</span></Label>
            <select
              id="industry"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              className={cn(
                "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                errors.industry ? "border-red-500" : ""
              )}
            >
              <option value="" disabled>Select an industry</option>
              {INDUSTRIES.map(industry => (
                <option key={industry} value={industry}>{industry}</option>
              ))}
            </select>
            {errors.industry && <p className="text-xs text-red-500">{errors.industry}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="target_audience">Target Audience <span className="text-red-500">*</span></Label>
          <Textarea
            id="target_audience"
            name="target_audience"
            value={formData.target_audience}
            onChange={handleChange}
            placeholder="Who are you trying to reach?"
            className={errors.target_audience ? 'border-red-500' : ''}
          />
          {errors.target_audience && <p className="text-xs text-red-500">{errors.target_audience}</p>}
        </div>

        <div className="space-y-2">
          <Label>Brand Personality <span className="text-red-500">*</span></Label>
          <div className="flex flex-wrap gap-2">
            {PERSONALITY_TRAITS.map(trait => {
              const isSelected = formData.brand_personality.includes(trait);
              return (
                <button
                  type="button"
                  key={trait}
                  onClick={() => togglePersonality(trait)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border",
                    isSelected 
                      ? "bg-blue-50 text-blue-700 border-blue-200 shadow-sm" 
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  )}
                >
                  {trait}
                </button>
              );
            })}
          </div>
          {errors.brand_personality && <p className="text-xs text-red-500">{errors.brand_personality}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="communication_tone">Communication Tone <span className="text-red-500">*</span></Label>
          <select
            id="communication_tone"
            name="communication_tone"
            value={formData.communication_tone}
            onChange={handleChange}
            className={cn(
              "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              errors.communication_tone ? "border-red-500" : ""
            )}
          >
            <option value="" disabled>Select a tone</option>
            {COMMUNICATION_TONES.map(tone => (
              <option key={tone} value={tone}>{tone}</option>
            ))}
          </select>
          {errors.communication_tone && <p className="text-xs text-red-500">{errors.communication_tone}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="core_values">Core Values</Label>
          <Textarea
            id="core_values"
            name="core_values"
            value={formData.core_values}
            onChange={handleChange}
            placeholder="e.g. Integrity, Innovation, Customer Success"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="preferred_keywords">Preferred Keywords</Label>
            <Textarea
              id="preferred_keywords"
              name="preferred_keywords"
              value={formData.preferred_keywords}
              onChange={handleChange}
              placeholder="e.g. Strategic, Supply Chain"
              className="min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="avoid_words">Words to Avoid</Label>
            <Textarea
              id="avoid_words"
              name="avoid_words"
              value={formData.avoid_words}
              onChange={handleChange}
              placeholder="e.g. Cheap, Guaranteed"
              className="min-h-[100px]"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="brand_description">Brand Description</Label>
          <Textarea
            id="brand_description"
            name="brand_description"
            value={formData.brand_description}
            onChange={handleChange}
            placeholder="A brief overview of what your company does and why it exists."
            className="min-h-[120px]"
          />
        </div>

        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-12 text-base font-semibold bg-gray-900 hover:bg-gray-800 text-white transition-all shadow-sm"
        >
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Generating Guidelines...
            </>
          ) : (
            'Generate Guidelines'
          )}
        </Button>
      </form>
    </div>
  );
}
