import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Clock, Share2 } from 'lucide-react';
import { notFound } from 'next/navigation';

const blogPostsData = {
  'future-of-ai-powered-business': {
    title: 'The Future of AI-Powered Business',
    category: 'AI Strategy',
    date: 'Oct 12, 2023',
    readTime: '5 min read',
    content: 'Artificial Intelligence is no longer a futuristic concept—it is the reality of modern enterprise strategy. In this article, we explore how generative AI models are transforming standard business processes into intelligent, self-optimizing workflows. Organizations that adopt AI comprehensively are seeing unprecedented gains in efficiency and market responsiveness. The key is not just implementing technology, but restructuring business strategy around these new capabilities.'
  },
  'dashboards-are-not-enough': {
    title: 'Why Dashboards Are Not Enough',
    category: 'Business Intelligence',
    date: 'Sep 28, 2023',
    readTime: '7 min read',
    content: 'For a decade, the business dashboard was the pinnacle of corporate intelligence. Today, it is merely the baseline. Static charts tell you what happened yesterday, but predictive analytics tells you what will happen tomorrow. Transitioning from descriptive to prescriptive analytics requires a shift in data architecture and organizational mindset. True business intelligence proactively recommends actions rather than passively displaying metrics.'
  },
  'building-decision-intelligence': {
    title: 'Building Decision Intelligence Systems',
    category: 'Innovation',
    date: 'Sep 15, 2023',
    readTime: '6 min read',
    content: 'Decision Intelligence (DI) applies machine learning and data science to the human decision-making process. By formalizing how decisions are made, DI systems can surface the right data at the right time, modeled against multiple possible scenarios. This ensures executives are not overwhelmed by data volume, but empowered by data clarity.'
  },
  'ai-transformation-roadmap': {
    title: 'AI Transformation: A Strategic Roadmap',
    category: 'AI Strategy',
    date: 'Aug 30, 2023',
    readTime: '8 min read',
    content: 'A successful AI transformation requires more than hiring data scientists. It demands a phased roadmap starting with data governance, moving through proof-of-concept pilot programs, and scaling to enterprise-wide deployment. Leadership must champion this change, ensuring ethical frameworks and continuous learning are baked into the corporate culture.'
  },
  'rise-of-automated-analytics': {
    title: 'The Rise of Automated Analytics',
    category: 'Technology',
    date: 'Aug 14, 2023',
    readTime: '4 min read',
    content: 'Manual data extraction and reporting are incredibly time-consuming and error-prone. The convergence of Robotic Process Automation (RPA) and AI means that entire analytics pipelines can now run autonomously. We examine the architecture required to set up self-maintaining data pipelines that alert humans only when anomalies are detected.'
  },
  'data-driven-culture': {
    title: 'Data-Driven Culture: Beyond the Buzzword',
    category: 'Business Intelligence',
    date: 'Jul 22, 2023',
    readTime: '6 min read',
    content: 'You can build the most advanced AI system in the world, but if your team doesn\'t trust it, they won\'t use it. Fostering a data-driven culture means democratizing data access, improving data literacy across non-technical teams, and aligning KPIs with actual data outcomes. Cultural transformation must happen concurrently with digital transformation.'
  }
};

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return Object.keys(blogPostsData).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const data = blogPostsData[params.slug as keyof typeof blogPostsData];
  if (!data) return { title: 'Not Found' };
  return {
    title: `${data.title} | Insights | Aurevix AI`,
    description: data.content.substring(0, 150) + '...',
  };
}

export default function BlogPostDetail({ params }: Props) {
  const post = blogPostsData[params.slug as keyof typeof blogPostsData];
  
  if (!post) {
    notFound();
  }

  return (
    <div className="flex flex-col w-full bg-white dark:bg-[#1A1A1A] min-h-screen">
      <section className="pt-32 pb-16 bg-cream dark:bg-burgundy-dark text-dark-text dark:text-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link href="/insights" className="inline-flex items-center text-burgundy dark:text-gold hover:underline font-medium mb-8">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back to Insights
          </Link>
          
          <div className="flex items-center gap-4 text-sm font-bold text-burgundy dark:text-gold uppercase tracking-wider mb-6">
            <span>{post.category}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-8 leading-tight">{post.title}</h1>
          
          <div className="flex items-center justify-between border-t border-b border-burgundy/10 dark:border-white/10 py-4">
            <div className="flex items-center text-dark-text/70 dark:text-cream/70 font-medium">
              <span>{post.date}</span>
              <span className="mx-4">•</span>
              <span className="flex items-center"><Clock className="w-4 h-4 mr-2" /> {post.readTime}</span>
            </div>
            <button className="p-2 rounded-full hover:bg-burgundy/10 dark:hover:bg-white/10 transition-colors" title="Share">
              <Share2 className="w-5 h-5 text-burgundy dark:text-gold" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="prose prose-lg dark:prose-invert max-w-none text-dark-text/80 dark:text-cream/90 leading-relaxed font-body">
            <p className="text-xl mb-8 leading-relaxed font-medium">
              {post.content}
            </p>
            {/* Hardcoded paragraphs for visual bulk since data is limited */}
            <p className="mb-6">
              When organizations begin their journey, they often focus entirely on the technology stack—choosing the right cloud provider, the best algorithms, and the fastest databases. While these are critical components, they are ultimately just tools. The real value is unlocked when these tools are applied to specific, high-value business problems.
            </p>
            <h3 className="text-2xl font-heading font-bold text-burgundy dark:text-gold mt-10 mb-4">The Strategic Imperative</h3>
            <p className="mb-6">
              Executive leadership must take an active role in defining what success looks like. If the goal is simply "use AI," the initiative will likely fail. However, if the goal is "reduce supply chain latency by 15% using predictive modeling," the path to success becomes clear and measurable.
            </p>
            <p className="mb-6">
              Furthermore, continuous iteration is required. The first model deployed will rarely be the best one. Establishing a feedback loop where human experts validate and refine the AI's outputs ensures that the system becomes more accurate and trusted over time.
            </p>
          </div>
          
          <div className="mt-20 pt-10 border-t border-burgundy/10 dark:border-white/10">
            <h3 className="text-2xl font-heading font-bold mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Displaying static related articles for demo */}
              <Link href="/insights/building-decision-intelligence" className="block p-6 rounded-2xl bg-cream dark:bg-burgundy-dark hover:shadow-md transition-all border border-transparent hover:border-burgundy/20">
                <p className="text-xs text-gold font-bold mb-2 uppercase">Innovation</p>
                <h4 className="font-heading font-bold text-lg">Building Decision Intelligence Systems</h4>
              </Link>
              <Link href="/insights/data-driven-culture" className="block p-6 rounded-2xl bg-cream dark:bg-burgundy-dark hover:shadow-md transition-all border border-transparent hover:border-burgundy/20">
                <p className="text-xs text-gold font-bold mb-2 uppercase">Business Intelligence</p>
                <h4 className="font-heading font-bold text-lg">Data-Driven Culture: Beyond the Buzzword</h4>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
