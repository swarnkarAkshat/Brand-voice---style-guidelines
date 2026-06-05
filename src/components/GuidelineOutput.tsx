import { useState } from 'react';
import type { BrandGuidelinesResponse } from '../types';
import { Copy, Check, Info } from 'lucide-react';
import { Button } from './ui/Button';

interface GuidelineOutputProps {
  data: BrandGuidelinesResponse | null;
  isLoading: boolean;
}

export function GuidelineOutput({ data, isLoading }: GuidelineOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!data) return;
    const formatValue = (val: string | string[] | undefined) => {
      if (!val) return '';
      if (Array.isArray(val)) return val.join(' • ');
      return val;
    };

    const preferredKeywords = Array.isArray(data.preferred_keywords) ? data.preferred_keywords.join(', ') : (data.preferred_keywords || '');
    const avoidWords = Array.isArray(data.avoid_words) ? data.avoid_words.join(', ') : (data.avoid_words || '');

    const textToCopy = `
Brand Voice: ${formatValue(data.brand_voice)}
Tone: ${formatValue(data.tone)}
Writing Style: ${formatValue(data.writing_style)}
Preferred Keywords: ${preferredKeywords}
Words To Avoid: ${avoidWords}
Sample Brand Statement: ${data.brand_statement || ''}
    `.trim();

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:p-8 w-full h-full min-h-[600px]">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Generated Brand Guide</h2>
        <div className="space-y-6 animate-pulse">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="space-y-3">
              <div className="h-5 bg-gray-200 rounded w-1/4"></div>
              <div className="h-10 bg-gray-100 rounded w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-gray-50 rounded-xl border border-gray-200 border-dashed p-6 lg:p-8 w-full h-full min-h-[600px] flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mb-4">
          <Info className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-medium text-gray-900 mb-2">Generated Brand Guide</h2>
        <p className="text-gray-500 max-w-sm">Fill in the form on the left and click "Generate Guidelines" to create your customized brand guide.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 lg:p-8 w-full h-full">
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-900">Generated Brand Guide</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="text-gray-600 border-gray-200 hover:bg-gray-50"
        >
          {copied ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? 'Copied!' : 'Copy Output'}
        </Button>
      </div>

      <div className="space-y-8">
        <Section title="Brand Voice" content={data.brand_voice} />
        <Section title="Tone" content={data.tone} />
        <Section title="Writing Style" content={data.writing_style} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ListSection title="Preferred Keywords" items={data.preferred_keywords} type="positive" />
          <ListSection title="Words To Avoid" items={data.avoid_words} type="negative" />
        </div>

        <div className="bg-gray-50 rounded-lg p-6 border border-gray-100">
          <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider mb-3">Sample Brand Statement</h3>
          <p className="text-gray-700 italic leading-relaxed text-lg font-serif">"{data.brand_statement || 'No statement generated'}"</p>
        </div>
      </div>
    </div>
  );
}

function Section({ title, content }: { title: string, content: string | string[] | undefined }) {
  if (!content || (Array.isArray(content) && content.length === 0)) {
    return (
      <div>
        <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider mb-2">{title}</h3>
        <p className="text-gray-700 leading-relaxed bg-white border border-gray-100 rounded-lg p-4 shadow-sm italic">Not specified</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider mb-2">{title}</h3>
      <div className="bg-white border border-gray-100 rounded-lg p-4 shadow-sm">
        {Array.isArray(content) ? (
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            {content.map((item, i) => (
              <li key={i} className="leading-relaxed">{item}</li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-700 leading-relaxed">{content}</p>
        )}
      </div>
    </div>
  );
}

function ListSection({ title, items, type }: { title: string, items: any, type: 'positive' | 'negative' }) {
  const isPositive = type === 'positive';
  
  const safeItems = Array.isArray(items) 
    ? items 
    : typeof items === 'string' 
      ? items.split(',').map(i => i.trim()).filter(Boolean)
      : [];

  return (
    <div>
      <h3 className="text-sm font-medium text-gray-900 uppercase tracking-wider mb-2">{title}</h3>
      <div className="flex flex-wrap gap-2 mt-3">
        {safeItems.length > 0 ? safeItems.map((item, i) => (
          <span 
            key={i} 
            className={`px-3 py-1 rounded-md text-sm font-medium border shadow-sm ${
              isPositive 
                ? 'bg-green-50 text-green-700 border-green-200' 
                : 'bg-red-50 text-red-700 border-red-200'
            }`}
          >
            {item}
          </span>
        )) : <span className="text-gray-400 text-sm italic">None specified</span>}
      </div>
    </div>
  );
}
