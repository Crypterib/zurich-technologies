import { ServiceItem, TeamMember, CaseStudy, TestimonialItem, StatItem, PillarCard } from '../types';

export const ZURICH_STATS: StatItem[] = [
  { value: '15+', label: 'Years of IT Excellence (Since 2007)' },
  { value: '250+', label: 'Successful Projects Delivered' },
  { value: '120+', label: 'Happy Global & Regional Clients' },
  { value: '30+', label: 'Tech Experts & Engineers' },
];

export const PILLARS: PillarCard[] = [
  {
    id: 'pillar-01',
    title: 'Digital Transformation',
    description: 'We provide expert insights and innovative technology strategies that empower organizations to adapt, evolve, and thrive in the modern landscape.',
    iconName: 'Sparkles',
  },
  {
    id: 'pillar-02',
    title: 'Expert IT Professionals',
    description: 'Our team consists of certified and highly skilled IT experts dedicated to delivering top-quality solutions that exceed client expectations.',
    iconName: 'UserCheck',
  },
  {
    id: 'pillar-03',
    title: 'Next-Gen Technology',
    description: 'Our solutions are powered by cloud, AI, and automation systems designed to enhance enterprise scalability and maximize speed-to-market.',
    iconName: 'Cpu',
  },
  {
    id: 'pillar-04',
    title: 'Reliable Client Support',
    description: 'We offer responsive, professional Support Level Agreements (SLAs) ensuring your software runs seamlessly with consistent, proactive system maintenance.',
    iconName: 'ShieldCheck',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Custom Software & Application Development',
    category: 'Software Development',
    description: 'Transforming custom business logic into highly secure, performant software. We build scalable backend engines and modular enterprise architectures.',
    features: [
      'Microservices-based backend architectures',
      'API-first strategy & integration portals',
      'Edge computing & reliable sync for low-bandwidth zones',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Python', 'Go'],
    successMetric: '99.99% Core Runtime Uptime',
    complexity: 'Enterprise',
  },
  {
    id: 'srv-2',
    title: 'Cloud Solutions & DevOps Transformation',
    category: 'Cloud Solutions & DevOps',
    description: 'Kubernetes deployment, cloud native migration, and zero-downtime CI/CD build scripts. We optimize your hosting infrastructure for maximum performance and cost efficiency.',
    features: [
      'Multi-cloud Kubernetes cluster architecture',
      'Automated infrastructure provisioning with IaC',
      'Continuous integrations & continuous delivery structures',
    ],
    techStack: ['AWS', 'GCP', 'Docker', 'Kubernetes', 'Terraform'],
    successMetric: '42% Reduction in Multi-Cloud Hosting Cost',
    complexity: 'Enterprise',
  },
  {
    id: 'srv-3',
    title: 'Web & Mobile Application Development',
    category: 'Web & Mobile App Development',
    description: 'Beautiful, intuitive user interfaces that load instantly. Multi-platform native mobile solutions engineered to deliver fluid transitions.',
    features: [
      'Offline-first synchronization models',
      'Stretched screen response layouts',
      'Direct Biometric & Hardware Integration (Camera, GPS)',
    ],
    techStack: ['React Native', 'TypeScript', 'Tailwind CSS', 'Vite'],
    successMetric: '4.8/5 average App Store Rating',
    complexity: 'Mid-Level',
  },
  {
    id: 'srv-4',
    title: 'Cybersecurity & Advanced IT Audit',
    category: 'Cybersecurity & IT Audit',
    description: 'Proactive vulnerability assessments, end-to-end data encryption, and penetration testing to keep your critical assets secure from elite threats.',
    features: [
      'Multi-tenant Zero-Trust posture mapping',
      'Automated real-time security scanning pipelines',
      'Complete compliance alignment audits (ISO 27001, NDPR)',
    ],
    techStack: ['OWASP ZAP', 'Kali Linux', 'Wazuh', 'HashiCorp Vault'],
    successMetric: '0 Incidents Post-Handover',
    complexity: 'Enterprise',
  },
  {
    id: 'srv-5',
    title: 'AI, Data Science & Process Automation',
    category: 'AI, Data Science & Automation',
    description: 'Inject intelligent decision-making logic, custom visual model training, automated reporting, and deep NLP summarization into your legacy workflows.',
    features: [
      'Natural Language processing & summarizers',
      'Data lake design & automated tabular analysis',
      'Robotic Process Automation (RPA) workflows',
    ],
    techStack: ['Gemini Pro SDK', 'TensorFlow', 'Apache Spark', 'Python'],
    successMetric: '14,000+ Human-Hours Saved Annually',
    complexity: 'Enterprise',
  },
  {
    id: 'srv-6',
    title: 'IT Consulting & Digital Strategy Architecture',
    category: 'IT Consulting & Digital Transformation',
    description: 'Design comprehensive technical blueprints, assist in tech leadership/coaching, and build detailed transition roadmaps to supercharge team capabilities.',
    features: [
      'Technology audit & legacy debt identification',
      'Disaster recovery planning & business continuity maps',
      'Digital upskilling execution workshops',
    ],
    techStack: ['TOGAF', 'Agile/Scrum Framework', 'ITIL V4'],
    successMetric: '100% Alignment with Corporate Goals',
    complexity: 'Standard',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Ahmad Musa',
    role: 'Sr. Software Engineer',
    bio: 'Pioneered several custom cloud-native transaction systems across West Africa. Specializes in building bulletproof high-concurrency Node.js and Python engines.',
    specialization: ['Backend Systems', 'Distributed Transactions', 'Microservices'],
    certifications: ['AWS Solutions Architect Pro', 'Oracle Certified Professional Java EE'],
    availability: 'Available',
  },
  {
    id: 'team-2',
    name: 'Khalid Mahmud',
    role: 'UI/UX Expert & Design Architect',
    bio: 'Crafts elite visual guidelines and responsive user experiences. Khalid is obsessed with clean typography, dynamic fluid animations, and high accessibility standards.',
    specialization: ['User Interaction Design', 'Bespoke Design Systems', 'Accessible Web Applications'],
    certifications: ['Google UX Design Professional', 'HCP Certified Accessibility Specialist'],
    availability: 'Consultation Only',
  },
  {
    id: 'team-3',
    name: 'Emmanuel David',
    role: 'Sr. DevOps & Infrastructure Lead',
    bio: 'Builds, deploys, and manages Kubernetes clusters with 100% automated Terraform scripts. Emmanuel is the guardian of security compliance and automated pipelines.',
    specialization: ['DevOps Transformation', 'Kubernetes Clusters', 'Zero-Trust Security Cloud'],
    certifications: ['Certified Kubernetes Administrator (CKA)', 'HashiCorp Certified Terraform Associate'],
    availability: 'Available',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Samuel David',
    role: 'Team Manager',
    company: 'Adira Finance',
    content: 'Their IT expertise helped streamline our complex multi-branch business processes and improve productivity. From consulting to final security hardening, everything was handled with excellence and premium attention to detail.',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Anas Shuaibu',
    role: 'Director & CEO',
    company: 'Adira Finance',
    content: 'Their team delivered exceptional technology solutions that transformed our operations. The tier-1 support, expert professionalism, and technology expertise exceeded our expectations. We highly recommend them to any serious enterprise looking for elite partners.',
    rating: 5,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-dangote',
    title: 'Supply Chain Cloud Transformation & Security Hardening',
    client: 'Dangote Group Representative Projects',
    industry: 'Logistics & Manufacturing',
    challenge: 'Legacy supply management systems suffered from critical sync lag, multi-second processing latencies, and frequent localized inventory discrepancies across West African hubs.',
    solution: 'Designed an offline-first distributed synchronization architecture over high-performance Kubernetes, secured via HashiCorp Vault. Real-time data syncs via light pub-sub channels to ensure continuous operational visibility.',
    results: [
      { stat: '0.4s', label: 'Global Inventory Sync Lag' },
      { stat: '3.4x', label: 'Processing Velocity Increase' },
      { stat: '0%', label: 'Database Vulnerability Exposure' },
    ],
    beforeVsAfter: {
      metric: 'Database Latency & Sync Times',
      before: '4,200ms',
      after: '180ms',
      percentImprovement: 95.7,
    },
    techTags: ['DevOps', 'Go Microservices', 'Kubernetes', 'AWS', 'Redis Cluster'],
  },
  {
    id: 'case-adira',
    title: 'Core Finance Application DevOps & Infrastructure Pipeline',
    client: 'Adira Finance',
    industry: 'Investment & Finance',
    challenge: 'Deployments were run manually, leading to human error, random downtime, and lack of compliance tracking, exposing transaction databases to audits.',
    solution: 'Implemented AWS automated IaC Terraform scripts, and built high-performance zero-downtime Blue/Green Docker pipelines with rigorous automated security testing.',
    results: [
      { stat: '100%', label: 'Automated CI/CD Workflows' },
      { stat: '0ms', label: 'Release Downtime' },
      { stat: '10/10', label: 'Compliance Audit Score' },
    ],
    beforeVsAfter: {
      metric: 'Release Cycle Duration',
      before: '18 hours (manual)',
      after: '4 minutes (automated)',
      percentImprovement: 99.6,
    },
    techTags: ['Terraform', 'GitHub Actions', 'Docker', 'AWS', 'OWASP Security Audit'],
  },
  {
    id: 'case-abuja',
    title: 'Federal Housing Diagnostic Portal & Smart Management System',
    client: 'Abuja Public Sector Initiative',
    industry: 'Public Sector',
    challenge: 'Manual housing requests were sluggish, lacked validation checks, and caused massive service logjams in the Maitama municipal council offices.',
    solution: 'Designed a highly responsive web-based citizens diagnostic portal combined with dynamic workflow routing and smart process queuing.',
    results: [
      { stat: '78%', label: 'Reduction in Processing Overheads' },
      { stat: '30,000+', label: 'Active Citizens Serviced' },
      { stat: '12 Days', label: 'Saved per Application' },
    ],
    beforeVsAfter: {
      metric: 'Avg Application Processing Time',
      before: '14 Days',
      after: '2 Hours',
      percentImprovement: 99.4,
    },
    techTags: ['React', 'Python Automation', 'PostgreSQL', 'Maitama Cloud Engine'],
  },
];

export const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'Transforming Business with Advanced IT Solutions',
    date: 'Feb 8, 2025',
    category: 'Technology',
    author: 'Admin',
    excerpt: 'Discover how modern technologies like cloud computing, machine intelligence, and modular software architectures are driving elite digital transformation.',
    readTime: '5 min read',
  },
  {
    id: 'blog-2',
    title: 'Building Secure and Scalable IT Infrastructure',
    date: 'Jan 24, 2025',
    category: 'DevOps & Security',
    author: 'Admin',
    excerpt: 'Learn why zero trust cloud access, automated system orchestration, and robust disaster recoverability constitute the bedrock of successful modern scaling.',
    readTime: '7 min read',
  },
  {
    id: 'blog-3',
    title: 'Innovative IT Solutions Driving Digital Transformation',
    date: 'Jan 10, 2025',
    category: 'Innovation',
    author: 'Admin',
    excerpt: 'How West African enterprises are using modular low-latency software engines to outpace competition and deliver state-of-the-art experiences.',
    readTime: '6 min read',
  },
];
