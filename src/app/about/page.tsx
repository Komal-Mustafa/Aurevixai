import { Metadata } from 'next';
import { Brain, Lightbulb, Target, Shield } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us | Aurevix AI',
  description: 'Learn about Aurevix AI, our mission, vision, and the leadership team driving AI innovation.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Banner */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-burgundy-dark to-burgundy text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">About Aurevix AI</h1>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Where AI Meets Business Strategy
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <SectionHeading label="OUR STORY" title="Pioneering the AI Revolution" />
          <p className="mt-8 text-lg text-dark-text/80 dark:text-cream/80 leading-relaxed">
            Founded with a singular vision to demystify artificial intelligence for enterprises, Aurevix AI has quickly grown into a premier global consulting firm. We recognized early on that technology alone does not drive success—it is the strategic application of technology that creates lasting value. Today, we partner with industry leaders across the globe to architect intelligent solutions that are robust, ethical, and transformational.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-cream dark:bg-[#2A0C16]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white dark:bg-burgundy-dark p-10 rounded-3xl shadow-xl border border-burgundy/5">
              <h3 className="text-2xl font-heading font-bold text-burgundy dark:text-gold mb-4">Our Mission</h3>
              <p className="text-lg text-dark-text/80 dark:text-cream/90">
                Helping businesses unlock the power of AI through strategic intelligence, deep innovation, and practical execution.
              </p>
            </div>
            <div className="bg-white dark:bg-burgundy-dark p-10 rounded-3xl shadow-xl border border-burgundy/5">
              <h3 className="text-2xl font-heading font-bold text-burgundy dark:text-gold mb-4">Our Vision</h3>
              <p className="text-lg text-dark-text/80 dark:text-cream/90">
                Creating a future where organizations make smarter, faster, and more ethical decisions powered by responsible AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <SectionHeading label="CORE VALUES" title="What Drives Us Forward" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Card icon={<Lightbulb className="w-8 h-8 text-gold" />} title="Innovation" description="Continuously pushing the boundaries of what's possible with modern AI architectures." />
            <Card icon={<Target className="w-8 h-8 text-gold" />} title="Strategy" description="Aligning technological capabilities with concrete business objectives." />
            <Card icon={<Brain className="w-8 h-8 text-gold" />} title="Impact" description="Focusing on solutions that deliver measurable ROI and transformative growth." />
            <Card icon={<Shield className="w-8 h-8 text-gold" />} title="Trust" description="Upholding the highest standards of data privacy, security, and AI ethics." />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-24 bg-cream dark:bg-[#2A0C16]">
        <div className="container mx-auto px-4">
          <SectionHeading label="OUR TEAM" title="Our Leadership" align="center" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-5xl mx-auto">
            {[
              { name: 'Dr. Elena Rostova', role: 'Chief Executive Officer', bio: 'Former AI Research Director with 15 years in enterprise digital transformation.' },
              { name: 'Marcus Chen', role: 'Chief Strategy Officer', bio: 'Expert in aligning ML capabilities with Fortune 500 corporate strategies.' },
              { name: 'Sarah Jenkins', role: 'Head of Data Science', bio: 'Pioneer in ethical AI frameworks and predictive enterprise modeling.' }
            ].map((leader, i) => (
              <div key={i} className="text-center group">
                <div className="w-48 h-48 mx-auto bg-burgundy/10 dark:bg-burgundy-dark rounded-full mb-6 overflow-hidden flex items-center justify-center border-4 border-white dark:border-[#1A1A1A] shadow-lg">
                  <span className="text-4xl font-heading text-burgundy dark:text-gold opacity-50">{leader.name.charAt(0)}</span>
                </div>
                <h4 className="text-xl font-heading font-bold text-dark-text dark:text-cream">{leader.name}</h4>
                <p className="text-gold font-medium mb-3">{leader.role}</p>
                <p className="text-dark-text/70 dark:text-cream/70 text-sm">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
