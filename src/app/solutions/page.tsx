import { Metadata } from 'next';
import { Users, LineChart, Cpu, Globe, Rocket, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Solutions | Aurevix AI',
  description: 'Discover tailored AI solutions designed to solve your most complex business challenges.',
};

export default function SolutionsPage() {
  const solutions = [
    {
      icon: <Users className="w-8 h-8 text-gold" />,
      title: 'Customer Intelligence',
      description: 'Leverage AI to deeply understand customer behavior, predict churn, and personalize experiences at scale.',
      capabilities: ['Sentiment Analysis', 'Churn Prediction', 'Hyper-personalization Engine']
    },
    {
      icon: <LineChart className="w-8 h-8 text-gold" />,
      title: 'Business Analytics',
      description: 'Advanced data models that turn operational data into crystal-clear strategic foresight.',
      capabilities: ['Demand Forecasting', 'Financial Modeling', 'Real-time KPIs']
    },
    {
      icon: <Cpu className="w-8 h-8 text-gold" />,
      title: 'Process Automation',
      description: 'Replace repetitive manual tasks with intelligent agents that learn and adapt.',
      capabilities: ['Intelligent Routing', 'Automated Compliance', 'Smart Data Entry']
    },
    {
      icon: <Globe className="w-8 h-8 text-gold" />,
      title: 'AI Transformation',
      description: 'End-to-end organizational change management to support enterprise AI adoption.',
      capabilities: ['Culture Workshops', 'AI Governance', 'Tech Stack Modernization']
    },
    {
      icon: <Rocket className="w-8 h-8 text-gold" />,
      title: 'Digital Strategy',
      description: 'Formulate digital-first business strategies that secure long-term competitive advantage.',
      capabilities: ['Market Positioning', 'Digital Twin Setup', 'Innovation Labs']
    }
  ];

  return (
    <div className="flex flex-col w-full">
      <section className="pt-32 pb-20 bg-burgundy-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Solutions</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Targeted AI frameworks designed for distinct business functions.
          </p>
        </div>
      </section>

      <section className="py-24 bg-cream dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((sol, index) => (
              <div key={index} className="bg-white dark:bg-burgundy-dark rounded-3xl p-8 shadow-sm border border-burgundy/10 hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="mb-6 bg-cream dark:bg-[#2A0C16] w-16 h-16 rounded-2xl flex items-center justify-center">
                  {sol.icon}
                </div>
                <h3 className="text-2xl font-heading font-bold mb-4">{sol.title}</h3>
                <p className="text-dark-text/70 dark:text-cream/70 mb-6 flex-grow">{sol.description}</p>
                <div className="mb-8">
                  <h4 className="text-sm font-bold text-burgundy dark:text-gold uppercase tracking-wider mb-3">Capabilities</h4>
                  <ul className="space-y-2">
                    {sol.capabilities.map((cap, i) => (
                      <li key={i} className="text-sm font-medium text-dark-text/80 dark:text-cream/90 flex items-center before:content-[''] before:w-1.5 before:h-1.5 before:bg-gold before:rounded-full before:mr-2">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/contact" className="mt-auto inline-flex items-center text-burgundy dark:text-white font-semibold hover:text-gold transition-colors">
                  Learn More <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white dark:bg-burgundy-dark">
        <div className="container mx-auto px-4 text-center">
          <SectionHeading label="BENEFITS" title="Why Choose Aurevix AI" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 max-w-5xl mx-auto">
            <div>
              <h4 className="text-2xl font-heading font-bold mb-4 text-burgundy dark:text-gold">Rapid Time-to-Value</h4>
              <p className="text-dark-text/70 dark:text-cream/70">Deploy minimum viable models in weeks, not months, ensuring fast ROI.</p>
            </div>
            <div>
              <h4 className="text-2xl font-heading font-bold mb-4 text-burgundy dark:text-gold">Enterprise Security</h4>
              <p className="text-dark-text/70 dark:text-cream/70">Bank-grade security and strict compliance with global data protection laws.</p>
            </div>
            <div>
              <h4 className="text-2xl font-heading font-bold mb-4 text-burgundy dark:text-gold">Scalable Architecture</h4>
              <p className="text-dark-text/70 dark:text-cream/70">Solutions built to seamlessly scale as your data and organization grow.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
