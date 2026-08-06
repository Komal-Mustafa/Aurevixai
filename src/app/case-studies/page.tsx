import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Case Studies | Aurevix AI',
  description: 'Explore how Aurevix AI has transformed enterprises through strategic artificial intelligence.',
};

const caseStudies = [
  {
    slug: 'customer-intelligence-platform',
    title: 'Customer Intelligence Platform',
    industry: 'FinTech',
    excerpt: 'How we helped a leading FinTech firm increase customer retention by 35% through predictive behavioral modeling.',
    tags: ['Machine Learning', 'Predictive Analytics']
  },
  {
    slug: 'ai-powered-supply-chain',
    title: 'AI-Powered Supply Chain',
    industry: 'Manufacturing',
    excerpt: 'Optimizing global logistics and inventory management for a Fortune 500 manufacturer, reducing waste by 22%.',
    tags: ['Optimization', 'Computer Vision']
  },
  {
    slug: 'predictive-analytics-dashboard',
    title: 'Predictive Analytics Dashboard',
    industry: 'Healthcare',
    excerpt: 'Enabling a regional hospital network to forecast patient admission rates and optimize staff scheduling.',
    tags: ['Business Intelligence', 'Data Architecture']
  },
  {
    slug: 'automated-risk-assessment',
    title: 'Automated Risk Assessment',
    industry: 'Banking',
    excerpt: 'Implementing NLP algorithms to automate loan risk evaluation, cutting processing time from days to minutes.',
    tags: ['NLP', 'Automation']
  }
];

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col w-full">
      <section className="pt-32 pb-20 bg-burgundy dark:bg-burgundy-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Case Studies</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Real-world impact driven by intelligent strategy and flawless execution.
          </p>
        </div>
      </section>

      <section className="py-24 bg-cream dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {caseStudies.map((study) => (
              <div key={study.slug} className="bg-white dark:bg-burgundy-dark rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-burgundy/10 group flex flex-col">
                <div className="h-48 bg-burgundy/5 dark:bg-[#2A0C16] relative flex items-center justify-center p-6">
                  <span className="text-burgundy/20 dark:text-gold/20 font-heading font-bold text-4xl text-center">{study.industry}</span>
                  <div className="absolute top-4 right-4 bg-white dark:bg-burgundy text-burgundy dark:text-gold text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    {study.industry}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-heading font-bold mb-4 group-hover:text-gold transition-colors">{study.title}</h3>
                  <p className="text-dark-text/70 dark:text-cream/70 mb-6 flex-grow">{study.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-8">
                    {study.tags.map((tag, i) => (
                      <span key={i} className="text-xs font-semibold bg-cream dark:bg-black/20 text-burgundy dark:text-cream px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link href={`/case-studies/${study.slug}`} className="inline-flex items-center text-burgundy dark:text-gold font-semibold mt-auto">
                    Read Full Case Study <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
