'use client';

import { motion } from 'framer-motion';
import { Brain, BarChart3, Zap, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { HeroBackground } from '@/components/hero';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Card } from '@/components/ui/Card';
import { TestimonialSlider } from '@/components/ui/TestimonialSlider';
import { FAQAccordion } from '@/components/ui/FAQAccordion';
import { NewsletterForm } from '@/components/ui/NewsletterForm';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative flex flex-col justify-center min-h-screen pt-20 pb-16 overflow-hidden bg-burgundy dark:bg-burgundy-dark">
        <HeroBackground />
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.p variants={itemVariants} className="text-sm font-semibold tracking-widest text-gold uppercase mb-4">
              AI-POWERED BUSINESS STRATEGY
            </motion.p>
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-heading font-bold text-white mb-6 leading-tight">
              Transforming Data Into Intelligent Business Decisions
            </motion.h1>
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-cream/80 mb-10 max-w-2xl mx-auto leading-relaxed">
              Aurevix AI partners with leading enterprises to build, scale, and integrate intelligent AI solutions that drive real business impact.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/services" className="px-8 py-4 rounded-full font-medium transition-all bg-gold text-burgundy-dark hover:bg-white hover:scale-105 w-full sm:w-auto text-center">
                Explore Solutions
              </Link>
              <Link href="/contact" className="px-8 py-4 rounded-full font-medium transition-all border border-cream text-cream hover:bg-cream/10 w-full sm:w-auto text-center">
                Contact Us
              </Link>
            </motion.div>

            {/* TRUST BADGES */}
            <motion.div variants={itemVariants} className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: Brain, label: 'AI Strategy' },
                { icon: BarChart3, label: 'Analytics' },
                { icon: Zap, label: 'Automation' },
              ].map((badge, idx) => (
                <div key={idx} className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <badge.icon className="w-6 h-6 text-gold" />
                  <span className="text-cream font-medium">{badge.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-cream dark:bg-[#2A0C16] border-b border-burgundy/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter end={150} suffix="+" label="Projects Delivered" />
            <AnimatedCounter end={50} suffix="+" label="Enterprise Clients" />
            <AnimatedCounter end={12} suffix="+" label="Countries" />
            <AnimatedCounter end={98} suffix="%" label="Client Satisfaction" />
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-white dark:bg-burgundy-dark relative">
        <div className="container mx-auto px-4">
          <SectionHeading label="OUR SERVICES" title="Intelligent Solutions for Modern Business" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            <Card
              icon={<Brain className="w-8 h-8 text-gold" />}
              title="AI Strategy Consulting"
              description="Comprehensive roadmaps for enterprise-wide AI adoption and transformation."
            />
            <Card
              icon={<BarChart3 className="w-8 h-8 text-gold" />}
              title="Business Intelligence"
              description="Advanced analytics that turn fragmented data into unified strategic insights."
            />
            <Card
              icon={<Zap className="w-8 h-8 text-gold" />}
              title="AI Automation"
              description="Streamlined intelligent workflows that reduce costs and increase operational speed."
            />
            <Card
              icon={<CheckCircle2 className="w-8 h-8 text-gold" />}
              title="Decision Intelligence"
              description="Predictive modeling tailored to support executive decision-making processes."
            />
          </div>
          
          <div className="mt-12 text-center">
            <Link href="/services" className="inline-flex items-center font-semibold text-burgundy dark:text-gold hover:underline">
              View All Services <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-cream dark:bg-[#2A0C16]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <SectionHeading label="ABOUT AUREVIX AI" title="Where Intelligence Meets Strategy" align="left" />
              <p className="mt-6 text-lg text-dark-text/80 dark:text-cream/80 mb-8 leading-relaxed">
                We believe that Artificial Intelligence is not just a technological upgrade, but a fundamental shift in how business is conducted. Our mission is to bridge the gap between complex AI capabilities and actionable business strategies.
              </p>
              <ul className="space-y-4 mb-8">
                {['Global network of AI specialists', 'Ethical and responsible AI frameworks', 'Tailored enterprise solutions'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-gold" />
                    <span className="text-dark-text dark:text-cream font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="px-6 py-3 rounded-full font-medium bg-burgundy text-white hover:bg-burgundy-dark transition-colors inline-block">
                Learn More
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[500px] rounded-3xl overflow-hidden bg-burgundy/10 backdrop-blur-lg border border-burgundy/20 flex items-center justify-center p-8"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-burgundy/20 to-transparent" />
              <div className="relative z-10 text-center">
                <Brain className="w-32 h-32 text-burgundy dark:text-gold mx-auto mb-6 opacity-50" />
                <h3 className="text-3xl font-heading font-bold text-burgundy dark:text-gold">Intelligence Amplified</h3>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-burgundy-dark text-white">
        <div className="container mx-auto px-4">
          <SectionHeading label="TESTIMONIALS" title="Trusted by Industry Leaders" align="center" className="text-white" />
          <div className="mt-16">
            <TestimonialSlider />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white dark:bg-[#1A1A1A]">
        <div className="container mx-auto px-4 max-w-3xl">
          <SectionHeading label="FAQ" title="Frequently Asked Questions" align="center" />
          <div className="mt-16">
            <FAQAccordion
              items={[
                {
                  question: 'What industries does Aurevix AI work with?',
                  answer: 'We partner with organizations across financial services, healthcare, manufacturing, retail, and technology sectors. Our AI solutions are tailored to each industry\'s unique challenges and regulatory requirements.',
                },
                {
                  question: 'How long does a typical AI consulting engagement take?',
                  answer: 'Engagements range from 4-week strategy assessments to 6-12 month full-scale AI transformation programs. We work with you to define a timeline that aligns with your business objectives and internal capacity.',
                },
                {
                  question: 'Do we need to have existing data infrastructure?',
                  answer: 'Not necessarily. We assess your current data maturity and can help build the foundational infrastructure needed for AI adoption, or work with your existing systems to implement intelligent solutions.',
                },
                {
                  question: 'What makes Aurevix AI different from other consulting firms?',
                  answer: 'We combine deep AI expertise with real business strategy. Our team includes both AI engineers and business strategists who work together to ensure every solution delivers measurable business impact, not just technical sophistication.',
                },
                {
                  question: 'How do you measure ROI on AI initiatives?',
                  answer: 'We establish clear KPIs at the start of every engagement, including efficiency gains, cost reductions, revenue impact, and decision-making speed. We track and report on these metrics throughout the project lifecycle.',
                },
                {
                  question: 'Can you work with our existing technology stack?',
                  answer: 'Absolutely. Our solutions are designed to integrate with your existing infrastructure. We are technology-agnostic and focus on finding the best tools and approaches for your specific business context.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative overflow-hidden bg-burgundy dark:bg-burgundy-dark text-white">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to Transform Your Business with AI?</h2>
          <p className="text-xl text-cream/80 mb-10">
            Join the forward-thinking enterprises that are leveraging our intelligence to shape the future.
          </p>
          <Link href="/contact" className="px-8 py-4 rounded-full font-medium text-lg bg-gold text-burgundy-dark hover:bg-white transition-colors inline-block">
            Get Started Today
          </Link>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16 bg-cream dark:bg-[#2A0C16] border-t border-burgundy/10">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h3 className="text-2xl font-heading font-bold mb-4">Stay Ahead of the Curve</h3>
          <p className="text-dark-text/70 dark:text-cream/70 mb-8">
            Subscribe to our newsletter for the latest insights in AI strategy and business intelligence.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
