import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash(
    process.env.ADMIN_PASSWORD || 'AurevixAdmin2026!',
    10
  );

  const admin = await prisma.user.upsert({
    where: { email: process.env.ADMIN_EMAIL || 'admin@aurevix.ai' },
    update: {},
    create: {
      email: process.env.ADMIN_EMAIL || 'admin@aurevix.ai',
      name: process.env.ADMIN_NAME || 'Aurevix Admin',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Create blog posts
  const posts = [
    {
      title: 'The Future of AI-Powered Business',
      slug: 'the-future-of-ai-powered-business',
      excerpt: 'How artificial intelligence is reshaping the landscape of modern business strategy and decision-making across industries.',
      content: 'Artificial intelligence is no longer a futuristic concept—it is the backbone of modern business strategy. Companies that embrace AI-driven decision-making are seeing unprecedented gains in efficiency, customer satisfaction, and revenue growth. From predictive analytics that forecast market trends to intelligent automation that streamlines operations, AI is transforming every aspect of how businesses operate. The key to success lies not just in adopting AI technology, but in integrating it strategically into your core business processes.',
      category: 'AI Strategy',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Why Dashboards Are Not Enough',
      slug: 'why-dashboards-are-not-enough',
      excerpt: 'Moving beyond static reporting to build truly intelligent business systems that drive action and results.',
      content: 'Traditional dashboards provide a rearview mirror of business performance. While they are essential for monitoring, they fall short of driving strategic action. Decision intelligence systems go beyond dashboards by combining predictive models, prescriptive analytics, and contextual recommendations. These systems do not just show you what happened—they tell you what to do next. Organizations that evolve from passive monitoring to active intelligence are outperforming their competitors by significant margins.',
      category: 'Business Intelligence',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Building Decision Intelligence Systems',
      slug: 'building-decision-intelligence-systems',
      excerpt: 'A comprehensive guide to creating systems that help organizations make better, faster, and more informed decisions.',
      content: 'Decision intelligence is an emerging discipline that combines data science, social science, and managerial science to help organizations make optimal decisions. Building these systems requires a deep understanding of both the technical infrastructure and the human decision-making process. Key components include data integration layers, machine learning models, scenario simulation engines, and intuitive user interfaces that present actionable insights to decision-makers.',
      category: 'Innovation',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'AI Transformation: A Strategic Roadmap',
      slug: 'ai-transformation-a-strategic-roadmap',
      excerpt: 'Step-by-step guidance for enterprises embarking on their AI transformation journey.',
      content: 'AI transformation is not a technology project—it is a business transformation enabled by technology. Successful AI adoption requires executive sponsorship, a clear strategy, and a phased implementation approach. Start with high-impact, low-complexity use cases to build momentum and demonstrate value. Then progressively tackle more complex challenges as your organization develops AI maturity. This roadmap provides a proven framework for navigating the transformation journey.',
      category: 'AI Strategy',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'The Rise of Automated Analytics',
      slug: 'the-rise-of-automated-analytics',
      excerpt: 'How automation is democratizing data analytics and making insights accessible to every business user.',
      content: 'Automated analytics is breaking down the barriers between data and decision-makers. Advanced AI systems can now automatically discover patterns, generate insights, and present recommendations without requiring specialized data science expertise. This democratization of analytics empowers business users at every level to make data-driven decisions, accelerating the pace of innovation and competitive advantage.',
      category: 'Technology',
      published: true,
      authorId: admin.id,
    },
    {
      title: 'Data-Driven Culture: Beyond the Buzzword',
      slug: 'data-driven-culture-beyond-the-buzzword',
      excerpt: 'Practical strategies for building a genuinely data-driven organization from the ground up.',
      content: 'Creating a data-driven culture requires more than technology investments. It demands a fundamental shift in how decisions are made at every level of the organization. Leaders must model data-driven behavior, teams need access to relevant data and tools, and incentive structures should reward evidence-based decision-making. This article explores the practical steps organizations can take to move beyond the buzzword and build a truly data-informed culture.',
      category: 'Business Intelligence',
      published: false,
      authorId: admin.id,
    },
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  console.log('✅ Blog posts created:', posts.length);

  // Create case studies
  const caseStudies = [
    {
      title: 'Customer Intelligence Platform',
      slug: 'customer-intelligence-platform',
      client: 'FinTech Innovators',
      problem: 'The organization lacked unified customer visibility across channels, leading to fragmented experiences and missed cross-sell opportunities worth millions in potential revenue.',
      solution: 'Aurevix AI designed and deployed a comprehensive customer intelligence platform powered by machine learning models that unified data from 12+ sources, predicted customer behavior, and generated personalized engagement strategies.',
      technology: 'Python, TensorFlow, AWS, Apache Kafka, React',
      impact: '360-degree customer view achieved. Cross-sell revenue increased by 34%. Customer satisfaction scores improved by 28%. Decision-making time reduced from days to minutes.',
      published: true,
    },
    {
      title: 'AI-Powered Supply Chain Optimization',
      slug: 'ai-powered-supply-chain-optimization',
      client: 'Global Manufacturing Corp',
      problem: 'The manufacturing company faced chronic inventory mismatches, excess holding costs, and frequent production delays due to inaccurate demand forecasting across their global supply chain.',
      solution: 'We implemented an AI-driven demand forecasting system using time-series analysis and ensemble machine learning models that processed historical sales data, market indicators, and external variables to predict demand with high accuracy.',
      technology: 'XGBoost, Prophet, AWS SageMaker, Snowflake',
      impact: 'Inventory holding costs reduced by 25%. Forecast accuracy improved from 67% to 94%. Production delays decreased by 40%. Annual savings of $3.2M achieved.',
      published: true,
    },
    {
      title: 'Predictive Analytics Dashboard',
      slug: 'predictive-analytics-dashboard',
      client: 'Healthcare Partners Network',
      problem: 'Healthcare providers needed a way to predict patient readmission risks and optimize resource allocation across their network of 50+ facilities, but relied on outdated manual reporting processes.',
      solution: 'Aurevix AI built a real-time predictive analytics platform that processes patient data, identifies high-risk cases, and provides actionable recommendations for care teams to intervene proactively.',
      technology: 'Python, PyTorch, PostgreSQL, Next.js, Docker',
      impact: 'Patient readmission rates reduced by 22%. Resource utilization improved by 35%. Clinical decision support adoption reached 89%. ROI achieved within 6 months.',
      published: true,
    },
    {
      title: 'Automated Risk Assessment',
      slug: 'automated-risk-assessment',
      client: 'SecureBank International',
      problem: 'The bank faced rising fraud costs and compliance risks with manual review processes that could not scale to handle the increasing volume and sophistication of financial crimes.',
      solution: 'We developed an intelligent risk assessment engine using real-time anomaly detection, behavioral biometrics, and graph analytics to identify suspicious activities and automate compliance workflows.',
      technology: 'PyTorch, Apache Kafka, Neo4j, Kubernetes',
      impact: 'Fraud detection rate improved by 67%. False positive rate reduced by 45%. Compliance processing time cut by 60%. Saved $2M in fraud losses in Q1 alone.',
      published: true,
    },
  ];

  for (const cs of caseStudies) {
    await prisma.caseStudy.upsert({
      where: { slug: cs.slug },
      update: {},
      create: cs,
    });
  }

  console.log('✅ Case studies created:', caseStudies.length);

  // Create subscribers
  const subscribers = [
    'ceo@globalstartup.com',
    'cto@enterprise-tech.com',
    'director@innovation-agency.com',
    'lead@techpartners.io',
    'manager@businessgrowth.net',
  ];

  for (const email of subscribers) {
    await prisma.subscriber.upsert({
      where: { email },
      update: {},
      create: { email, active: true },
    });
  }

  console.log('✅ Subscribers created:', subscribers.length);
  console.log('🎉 Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
