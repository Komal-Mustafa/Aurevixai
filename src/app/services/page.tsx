import { Metadata } from 'next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = {
  title: 'Services | Aurevix AI',
  description: 'Explore our premium AI consulting services including AI Strategy, Business Intelligence, Automation, and Decision Intelligence.',
};

export default function ServicesPage() {
  const services = [
    {
      title: 'AI Strategy Consulting',
      description: 'We develop comprehensive roadmaps for enterprise-wide AI adoption and transformation. Our consultants work closely with executive leadership to identify high-impact opportunities, assess technical readiness, and create a phased approach to implementation.',
      features: [
        'AI Readiness Assessment',
        'Enterprise AI Roadmap Development',
        'ROI & Impact Analysis',
        'Ethical AI Guidelines Creation',
        'Vendor Evaluation & Selection'
      ]
    },
    {
      title: 'Business Intelligence',
      description: 'Transform fragmented data silos into unified, actionable strategic insights. We design and implement robust BI architectures that provide real-time visibility into your most critical business metrics.',
      features: [
        'Data Warehouse Architecture',
        'Real-time Dashboard Development',
        'Predictive Analytics Modeling',
        'Data Governance Frameworks',
        'Self-Service Analytics Implementation'
      ]
    },
    {
      title: 'AI Automation',
      description: 'Streamline intelligent workflows that reduce costs and dramatically increase operational speed. By combining RPA with cognitive services, we automate complex, decision-based processes.',
      features: [
        'Cognitive Process Automation',
        'Intelligent Document Processing',
        'Customer Support Automation (NLP)',
        'Supply Chain Optimization',
        'Automated Quality Assurance'
      ]
    },
    {
      title: 'Decision Intelligence',
      description: 'Augment human decision-making with advanced predictive modeling. We build sophisticated systems tailored to support C-suite executives in navigating complex strategic choices under uncertainty.',
      features: [
        'Scenario Planning Models',
        'Risk Assessment Algorithms',
        'Market Trend Forecasting',
        'Dynamic Pricing Engines',
        'Resource Allocation Optimization'
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="pt-32 pb-20 bg-burgundy dark:bg-burgundy-dark text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Comprehensive solutions tailored to navigate the complexities of the modern digital landscape.
          </p>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          {services.map((service, index) => (
            <div key={index} className={`flex flex-col lg:flex-row items-center gap-16 mb-24 last:mb-0 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="w-full lg:w-1/2">
                <div className="aspect-[4/3] bg-cream dark:bg-burgundy-dark rounded-3xl p-8 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-burgundy/10 to-transparent"></div>
                  <h3 className="text-4xl font-heading font-bold text-burgundy dark:text-gold opacity-30 text-center">{service.title}</h3>
                </div>
              </div>
              <div className="w-full lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark-text dark:text-white mb-6">{service.title}</h2>
                <p className="text-lg text-dark-text/70 dark:text-cream/70 mb-8 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-gold flex-shrink-0" />
                      <span className="text-dark-text font-medium dark:text-cream">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="inline-flex items-center font-semibold text-burgundy dark:text-gold hover:underline">
                  Discuss this service <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-cream dark:bg-[#2A0C16]">
        <div className="container mx-auto px-4 text-center">
          <SectionHeading label="OUR METHODOLOGY" title="The Aurevix Process" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mt-16 relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-burgundy/20 dark:bg-gold/20 -translate-y-1/2 z-0"></div>
            {['Discovery', 'Strategy', 'Implementation', 'Optimization'].map((step, i) => (
              <div key={i} className="relative z-10">
                <div className="w-16 h-16 mx-auto bg-burgundy dark:bg-gold text-white dark:text-burgundy-dark rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-lg border-4 border-cream dark:border-[#2A0C16]">
                  {i + 1}
                </div>
                <h4 className="text-xl font-heading font-bold mb-3">{step}</h4>
                <p className="text-dark-text/70 dark:text-cream/70 text-sm">Rigorous execution at every stage.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-burgundy-dark text-center text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-6">Need a custom enterprise solution?</h2>
          <Link href="/contact" className="px-8 py-4 rounded-full font-medium bg-gold text-burgundy-dark hover:bg-white transition-colors inline-block">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
