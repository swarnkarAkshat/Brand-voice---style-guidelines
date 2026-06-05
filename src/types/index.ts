export interface BrandGuidelinesRequest {
  company_name: string;
  industry: string;
  target_audience: string;
  brand_personality: string[];
  communication_tone: string;
  core_values: string;
  preferred_keywords: string;
  avoid_words: string;
  brand_description: string;
}

export interface BrandGuidelinesResponse {
  brand_voice: string | string[];
  tone: string | string[];
  writing_style: string | string[];
  preferred_keywords: string[];
  avoid_words: string[];
  brand_statement?: string;
}
