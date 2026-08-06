import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { notFound } from 'next/navigation';

const caseStudiesData = {
  'customer-intelligence-platform': {
    title: 'Customer Intelligence Platform',
    client: 'Global FinTech Firm',
    industry: 'FinTech',
    problem: 'The client was experiencing a high churn rate among their premium users. Their existing data infrastructure was heavily siloed, making it impossible to gain a unified view of customer interactions across platforms.',
    solution: 'Aurevix AI designed a centralized data lake and implemented advanced machine learning models to analyze behavior patterns in real-time. We deployed a predictive churn model integrated directly into their CRM.',
    impact: ['35% reduction in premium user churn', '120% ROI within the first 6 months', 'Real-time dashboard deployment across 4 regional offices'],
    tags: ['Machine Learning', 'Predictive Analytics', 'Data Lake Architecture']
  },
  'ai-powered-supply-chain': {
    title: 'AI-Powered Supply Chain',
    client: 'Fortune 500 Manufacturer',
    industry: 'Manufacturing',
    problem: 'Inconsistent supply chain visibility led to massive inventory overstock and periodic shortages. Manual forecasting could not account for volatile global market shifts.',
    solution: 'We implemented an end-to-end AI optimization engine leveraging computer vision at warehouses and predictive analytics for demand forecasting. The system automatically adjusted procurement orders based on global data signals.',
    impact: ['22% reduction in material waste', '$14M annual cost savings', '99.2% forecast accuracy achieved'],
    tags: ['Optimization', 'Computer Vision', 'Demand Forecasting']
  },
  'predictive-analytics-dashboard': {
    title: 'Predictive Analytics Dashboard',
    client: 'Regional Healthcare Network',
    industry: 'Healthcare',
    problem: 'Hospitals faced critical staffing shortages during unexpected patient surges. Administrators relied on historical averages rather than dynamic, real-time predictions.',
    solution: 'Our team built a secure, HIPAA-compliant Business Intelligence architecture. We developed predictive models that factored in local health trends, weather, and community events to forecast admission rates.',
    impact: ['40% reduction in understaffed shifts', 'Improved patient care metrics', 'Seamless adoption by over 50 department heads'],
    tags: ['Business Intelligence', 'Data Architecture', 'Healthcare Tech']
  },
  'automated-risk-assessment': {
    title: 'Automated Risk Assessment',
    client: 'International Bank',
    industry: 'Banking',
    problem: 'Loan processing required intensive manual review, causing delays of up to 7 days and frustrating commercial clients.',
    solution: 'Aurevix AI engineered an NLP-driven automation pipeline that extracted key financial data from unstructured documents, instantly computing a standardized risk score for underwriter review.',
    impact: ['Processing time reduced from days to minutes', '85% automation of initial review steps', 'Zero increase in default rates'],
    tags: ['NLP', 'Automation', 'Risk Modeling']
  }
};

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return Object.keys(caseStudiesData).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const data = caseStudiesData[params.slug as keyof typeof caseStudiesData];
  if (!data) return { title: 'Not Found' };
  return {
    title: `${data.title} | Case Study | Aurevix AI`,
    description: `Read how Aurevix AI transformed ${data.client} with ${data.title}.`,
  };
}

export default function CaseStudyDetail({ params }: Props) {
  const study = caseStudiesData[params.slug as keyof typeof caseStudiesData];
  
  if (!study) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#1A1A1A]">
      <section className="pt-32 pb-20 bg-burgundy-dark text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link href="/case-studies" className="inline-flex items-center text-gold hover:text-white transition-colors mb-8 font-medium">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Case Studies
          </Link>
          <div className="inline-block bg-white/10 px-4 py-1 rounded-full text-sm font-bold tracking-wider uppercase mb-6 text-gold">
            {study.industry}
          </div>
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">{study.title}</h1>
          <p className="text-xl text-cream/80">Client: {study.client}</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2 className="text-3xl font-heading font-bold text-burgundy dark:text-gold mb-6">The Challenge</h2>
            <p className="text-dark-text/80 dark:text-cream/80 leading-relaxed mb-12">{study.problem}</p>

            <h2 className="text-3xl font-heading font-bold text-burgundy dark:text-gold mb-6">Our Solution</h2>
            <p className="text-dark-text/80 dark:text-cream/80 leading-relaxed mb-8">{study.solution}</p>
            
            <div className="bg-cream dark:bg-burgundy-dark p-8 rounded-2xl mb-12 border border-burgundy/10">
              <h3 className="text-xl font-bold mb-4">Technologies Leveraged</h3>
              <div className="flex flex-wrap gap-2">
                {study.tags.map((tag, i) => (
                  <span key={i} className="bg-white dark:bg-[#1A1A1A] text-burgundy dark:text-cream px-4 py-2 rounded-lg font-medium text-sm shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <h2 className="text-3xl font-heading font-bold text-burgundy dark:text-gold mb-6">Business Impact</h2>
            <ul className="space-y-4 mb-16">
              {study.impact.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0 mt-1" />
                  <span className="text-xl font-medium text-dark-text dark:text-white">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 text-center bg-burgundy/5 dark:bg-burgundy-dark p-12 rounded-3xl">
            <h3 className="text-2xl font-heading font-bold mb-6">Ready to achieve similar results?</h3>
            <Link href="/contact" className="px-8 py-4 rounded-full font-medium bg-burgundy text-white hover:bg-burgundy-dark dark:bg-gold dark:text-burgundy-dark dark:hover:bg-white transition-colors inline-block">
              Start a Conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
