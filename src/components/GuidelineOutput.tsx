import { useState } from 'react';
import type { BrandGuidelinesResponse } from '../types';
import { Copy, Check, Info, Quote, MessageSquare, Zap, PenTool, ThumbsUp, AlertTriangle } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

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
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-gray-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 lg:p-8 w-full h-full min-h-[600px] flex flex-col">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">Generating Guide...</h2>
        <div className="space-y-6 animate-pulse flex-1">
          <div className="h-24 bg-gray-100 rounded-xl w-full mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="h-32 bg-gray-100 rounded-xl w-full"></div>
             <div className="h-32 bg-gray-100 rounded-xl w-full"></div>
             <div className="h-32 bg-gray-100 rounded-xl w-full md:col-span-2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/50 backdrop-blur-xl rounded-2xl border border-gray-200/60 border-dashed p-6 lg:p-8 w-full h-full min-h-[600px] flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white/80">
        <div className="w-20 h-20 bg-gradient-to-tr from-blue-50 to-indigo-50 text-blue-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-blue-100">
          <Info className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-3 tracking-tight">Your Brand Guide Awaits</h2>
        <p className="text-gray-500 max-w-md text-lg leading-relaxed">Click "Generate Guidelines" to create your customized, AI-powered brand voice and style guideline.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 lg:p-8 w-full h-full max-h-[85vh] overflow-y-auto overflow-x-hidden relative group">
      {/* Subtle decorative background gradient */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-50/50 to-transparent rounded-bl-full pointer-events-none -z-0"></div>
      
      <div className="flex items-center justify-between mb-8 pb-5 border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-md z-20 pt-2 -mt-2">
        <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-700 tracking-tight">Brand Guideline</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="text-gray-600 border-gray-200 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 rounded-lg shadow-sm bg-white"
        >
          {copied ? <Check className="w-4 h-4 mr-2 text-green-500" /> : <Copy className="w-4 h-4 mr-2" />}
          {copied ? 'Copied!' : 'Copy to Clipboard'}
        </Button>
      </div>

      <div className="space-y-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Section 
            title="Brand Voice" 
            content={data.brand_voice} 
            icon={<MessageSquare className="w-5 h-5 text-blue-500" />}
            colorClass="bg-blue-50/50 border-blue-100/50"
          />
          <Section 
            title="Communication Tone" 
            content={data.tone} 
            icon={<Zap className="w-5 h-5 text-amber-500" />}
            colorClass="bg-amber-50/50 border-amber-100/50"
          />
        </div>

        <Section 
          title="Writing Style Guidelines" 
          content={data.writing_style} 
          icon={<PenTool className="w-5 h-5 text-purple-500" />}
          colorClass="bg-purple-50/50 border-purple-100/50"
          fullWidth
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <ListSection 
            title="Preferred Keywords" 
            items={data.preferred_keywords} 
            type="positive" 
            icon={<ThumbsUp className="w-5 h-5 text-emerald-600" />}
          />
          <ListSection 
            title="Words to Avoid" 
            items={data.avoid_words} 
            type="negative" 
            icon={<AlertTriangle className="w-5 h-5 text-rose-500" />}
          />
        </div>

        {/* Brand Statement Banner */}
        {data.brand_statement && (
          <div className="relative bg-gradient-to-br from-indigo-50/80 via-blue-50/50 to-white rounded-xl p-6 border border-indigo-100/50 shadow-sm overflow-hidden group/statement transition-all duration-300 hover:shadow-md mt-4">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-blue-400"></div>
            <Quote className="absolute right-4 bottom-4 w-24 h-24 text-indigo-500/5 rotate-6 transform transition-transform duration-500 group-hover/statement:rotate-12 group-hover/statement:scale-110" />
            <h3 className="text-xs font-bold text-indigo-600 uppercase tracking-widest mb-3 flex items-center">
              Brand Statement
            </h3>
            <p className="text-gray-800 text-lg md:text-xl font-serif leading-relaxed italic relative z-10">
              "{data.brand_statement}"
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

function Section({ title, content, icon, colorClass, fullWidth = false }: { title: string, content: string | string[] | undefined, icon: React.ReactNode, colorClass: string, fullWidth?: boolean }) {
  if (!content || (Array.isArray(content) && content.length === 0)) return null;

  return (
    <div className={cn("rounded-xl border shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5", colorClass, fullWidth && "col-span-full")}>
      <div className="p-5">
        <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2.5">
          {icon}
          {title}
        </h3>
        {Array.isArray(content) ? (
          <ul className="space-y-3">
            {content.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current opacity-40 shrink-0"></div>
                <span className="text-gray-700 leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-700 leading-relaxed">{content}</p>
        )}
      </div>
    </div>
  );
}

function ListSection({ title, items, type, icon }: { title: string, items: any, type: 'positive' | 'negative', icon: React.ReactNode }) {
  const isPositive = type === 'positive';
  
  const safeItems = Array.isArray(items) 
    ? items 
    : typeof items === 'string' 
      ? items.split(',').map(i => i.trim()).filter(Boolean)
      : [];

  if (safeItems.length === 0) return null;

  return (
    <div className={cn("rounded-xl border shadow-sm p-5 transition-all duration-300 hover:shadow-md", isPositive ? "bg-emerald-50/30 border-emerald-100/50" : "bg-rose-50/30 border-rose-100/50")}>
      <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2.5">
        {icon}
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">
        {safeItems.map((item, i) => (
          <span 
            key={i} 
            className={cn(
              "px-3.5 py-1.5 rounded-lg text-sm font-semibold border shadow-sm transition-all duration-200 hover:scale-105 cursor-default",
              isPositive 
                ? "bg-white text-emerald-700 border-emerald-200 hover:border-emerald-300 hover:shadow-emerald-100" 
                : "bg-white text-rose-700 border-rose-200 hover:border-rose-300 hover:shadow-rose-100"
            )}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
