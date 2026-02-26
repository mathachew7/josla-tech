import { createContext, createElement, useContext, useMemo, useState } from 'react';

export const company = {
  name: 'Josla Tech',
  email: 'subashwork10@gmail.com',
  phone: '(469) 801-9025',
  headquarters: 'Dallas-Fort Worth, Texas & Saint Louis, Missouri',
  availability: 'Monday-Friday, 8:30 AM to 6:30 PM CT',
};

export const mainNav = [
  { label: 'Services', path: '/services' },
  { label: 'Process', path: '/process' },
  { label: 'Work', path: '/work' },
  { label: 'Models', path: '/models' },
  { label: 'Contact', path: '/contact' },
];

export const legalNav = [
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Security', path: '/security' },
];

export const pageHeroImages = {
  services:
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1800&q=80',
  process:
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1800&q=80',
  work:
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=80',
  models:
    'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1800&q=80',
  contact:
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1800&q=80',
  privacy:
    'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1800&q=80',
  terms:
    'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1800&q=80',
  security:
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1800&q=80',
};

export const sectionImages = {
  about:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80',
  testimonials:
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
  contactSupport:
    'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80',
};

export const homeHero = {
  eyebrow: 'Software Development Company',
  title: 'Full-cycle IT engineering for web, mobile, cloud, and AI products.',
  description:
    'Josla Tech builds and scales real software systems for businesses that need performance, reliability, security, and fast release velocity.',
  primaryCta: 'Start Your Project',
  secondaryCta: 'Explore Services',
  image:
    'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80',
  imageAlt: 'Software engineering team collaborating in front of dashboards',
  stats: [
    { label: 'Software releases delivered', value: '420+' },
    { label: 'Average delivery acceleration', value: '2.8x' },
    { label: 'Post-launch uptime achieved', value: '99.95%' },
  ],
};

export const businessPillars = [
  {
    title: 'Engineering-Led Delivery',
    copy: 'Senior engineers and product builders own architecture, code quality, and launch outcomes from start to finish.',
  },
  {
    title: 'Real Product Thinking',
    copy: 'Every feature roadmap is shaped around user workflows, platform reliability, and measurable business results.',
  },
  {
    title: 'Production-Ready Standards',
    copy: 'Security, observability, and automation are built in from day one to support scale and resilience.',
  },
];

export const services = [
  {
    title: 'Web App Development',
    summary: 'Modern web platforms, dashboards, and customer-facing applications built for scale.',
    bullets: ['React and Next.js frontends', 'Node.js and API backends', 'End-to-end QA and release testing'],
  },
  {
    title: 'Mobile App Engineering',
    summary: 'Cross-platform and native mobile apps with strong performance and maintainable architecture.',
    bullets: ['iOS and Android delivery', 'React Native and Flutter builds', 'CI pipelines for app releases'],
  },
  {
    title: 'Cloud Infrastructure',
    summary: 'Secure cloud environments and deployment systems for fast and stable operations.',
    bullets: ['AWS, Azure, and GCP setup', 'Infrastructure as code', 'Scalability and cost optimization'],
  },
  {
    title: 'DevOps & Automation',
    summary: 'Automated build, test, and deployment workflows to reduce errors and improve velocity.',
    bullets: ['CI/CD implementation', 'Monitoring and alerts', 'Performance and incident response'],
  },
  {
    title: 'Data Platforms & AI Features',
    summary: 'Data pipelines and AI-powered capabilities integrated into real production products.',
    bullets: ['ETL and data architecture', 'LLM and model feature integration', 'MLOps and governance workflows'],
  },
  {
    title: 'Cybersecurity & Hardening',
    summary: 'Security controls and compliance practices to protect systems and customer data.',
    bullets: ['Threat mitigation planning', 'Access controls and audit logs', 'Platform security reviews'],
  },
];

export const industries = [
  'Healthcare Platforms',
  'Financial Technology',
  'Retail & Ecommerce',
  'Logistics & Transportation',
  'SaaS Products',
  'Enterprise Operations',
];

export const processSteps = [
  {
    step: '01',
    title: 'Product Discovery',
    detail: 'We map product goals, user needs, and technical constraints to define what should be built first.',
  },
  {
    step: '02',
    title: 'System Design',
    detail: 'Architecture, data flows, and integration plans are finalized before heavy development begins.',
  },
  {
    step: '03',
    title: 'Agile Build Cycles',
    detail: 'Teams deliver in short sprints with demos, QA automation, and transparent progress updates.',
  },
  {
    step: '04',
    title: 'Production Launch',
    detail: 'We execute release plans with monitoring and rollback readiness for a safe go-live.',
  },
  {
    step: '05',
    title: 'Scale & Improve',
    detail: 'After launch, we optimize performance, reliability, and feature velocity with continuous iteration.',
  },
];

export const deliveryArtifacts = [
  'Technical architecture blueprint and integration map',
  'Prioritized product backlog and sprint delivery plan',
  'Automated testing strategy and quality scorecards',
  'Deployment checklist and production readiness gate',
  'Operational runbooks and incident escalation workflow',
];

export const caseStudies = [
  {
    title: 'Healthcare Member Platform Rebuild',
    sector: 'Healthcare Technology',
    result: 'Reduced support tickets by 43% and improved member task completion by 31%.',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Patient portal workflow redesign', 'Secure authentication and access controls', 'Real-time service and eligibility data'],
  },
  {
    title: 'AI-Powered Finance Operations Automation',
    sector: 'FinTech',
    result: 'Cut manual reconciliation workload by 58% in 10 weeks.',
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Document parsing and validation pipeline', 'Human review controls with confidence scoring', 'Audit-ready decision tracking'],
  },
  {
    title: 'Cloud Reliability & Performance Program',
    sector: 'Retail SaaS',
    result: 'Raised uptime to 99.96% while reducing infrastructure spend by 24%.',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80',
    highlights: ['Kubernetes autoscaling and rightsizing', 'Service-level monitoring and alerting', 'Cost governance and usage policies'],
  },
];

export const testimonials = [
  {
    quote:
      'Josla Tech rebuilt core parts of our platform with clean engineering discipline and clear communication. The delivery quality was outstanding.',
    author: 'Director of Engineering, HealthTech Product Company',
  },
  {
    quote:
      'Their team moved fast without sacrificing architecture quality. We shipped major features with confidence and fewer production incidents.',
    author: 'VP Product, Enterprise SaaS Organization',
  },
];

export const clientLogos = [
  'NorthGrid Logistics',
  'Aurelia Health',
  'VertexPay Systems',
  'CloudSpan Retail',
  'NexaFlow SaaS',
  'Redwood Finance',
];

export const clientReviews = [
  {
    name: 'Megan Carter',
    role: 'Head of Product, NorthGrid Logistics',
    rating: 5,
    review:
      'Their engineers shipped a complex operations dashboard fast and with exceptional code quality. We scaled feature delivery immediately.',
  },
  {
    name: 'Daniel Ruiz',
    role: 'CTO, Aurelia Health',
    rating: 5,
    review:
      'Strong architecture decisions and a very transparent sprint process. Production incidents went down while release confidence increased.',
  },
  {
    name: 'Sophie Lin',
    role: 'VP Engineering, VertexPay Systems',
    rating: 4,
    review:
      'Great cross-functional collaboration. They integrated with our team smoothly and delivered modern APIs and cloud automation on schedule.',
  },
];

export const engagementModels = [
  {
    name: 'Project-Based Build',
    timeline: '8-20 weeks',
    pricing: 'Typical range: $30k-$180k',
    idealFor: 'Teams building a focused product release, migration, or platform module.',
    inclusions: ['Dedicated delivery squad', 'Milestone-based roadmap', 'Testing and launch support'],
  },
  {
    name: 'Dedicated Engineering Team',
    timeline: 'Monthly engagement',
    pricing: 'Typical range: $35k-$110k / month',
    idealFor: 'Organizations requiring continuous product development and scaling support.',
    inclusions: ['Engineers, QA, and tech lead', 'Sprint planning and reporting', 'Continuous delivery pipeline'],
  },
  {
    name: 'Managed IT Partnership',
    timeline: '6-24 months',
    pricing: 'Custom enterprise pricing',
    idealFor: 'Businesses modernizing critical systems across multiple products and teams.',
    inclusions: ['Multi-stream engineering program', 'Security and reliability governance', 'Long-term technical ownership'],
  },
];

export const trustMarks = [
  'Web & mobile product teams',
  'Cloud-native architecture',
  'AI and data engineering',
  'DevOps and QA automation',
];

export const privacySections = [
  {
    title: 'Information We Collect',
    points: [
      'Contact and project details submitted through forms, including name, email, company, and message.',
      'Technical usage data such as browser type, device metadata, and page interaction analytics.',
      'Communication records from inquiries related to software projects or support.',
    ],
  },
  {
    title: 'How Information Is Used',
    points: [
      'Respond to inquiries, evaluate project fit, and communicate delivery options.',
      'Improve website performance, accessibility, and relevance of technical content.',
      'Maintain platform security and meet legal obligations where applicable.',
    ],
  },
  {
    title: 'Retention and Data Control',
    points: [
      'Inquiry data is stored only as needed for operational follow-up and compliance obligations.',
      'Requests to update or delete submitted personal data can be sent to subashwork10@gmail.com.',
      'Access to business communication data is controlled through internal permission policies.',
    ],
  },
];

export const termsSections = [
  {
    title: 'Website and Service Information',
    points: [
      'Content on this site is informational and does not constitute a binding services agreement.',
      'Project scope, cost, and timelines are finalized only in signed contracts and statements of work.',
      'Any sample metrics are illustrative and may vary based on system complexity and constraints.',
    ],
  },
  {
    title: 'Acceptable Use',
    points: [
      'Users may not attempt unauthorized access, harmful automation, or service disruption.',
      'Security testing against this site requires explicit written authorization.',
      'Misuse may result in blocked access and legal action when required.',
    ],
  },
  {
    title: 'Liability and Revisions',
    points: [
      'Josla Tech is not liable for indirect damages caused by temporary service interruptions.',
      'Site content, services, and legal terms may be updated to reflect operational changes.',
      'Continued use of the site after updates constitutes acceptance of revised terms.',
    ],
  },
];

export const securitySections = [
  {
    title: 'Secure Development Practices',
    points: [
      'Code review, dependency scanning, and controlled release workflows are built into delivery.',
      'Separation of development, staging, and production environments to reduce risk.',
      'Authentication and authorization controls aligned with least-privilege access principles.',
    ],
  },
  {
    title: 'Operational Security Controls',
    points: [
      'Continuous monitoring for platform health, suspicious activity, and service degradation.',
      'Encrypted transport and protected data storage for sensitive application information.',
      'Documented incident response and escalation paths for production events.',
    ],
  },
  {
    title: 'Governance and Compliance',
    points: [
      'Regular review of tools and vendors to reduce third-party security exposure.',
      'Policy updates to align with evolving client requirements and regulatory standards.',
      'Security awareness practices for technical and operational teams.',
    ],
  },
];

const PUBLISHED_CONTENT_KEY = 'josla_published_content_v1';
const PUBLISHED_AT_KEY = 'josla_published_at_v1';
const DRAFT_CONTENT_KEY = 'josla_draft_content_v1';

export const defaultSiteContent = {
  company,
  mainNav,
  legalNav,
  pageHeroImages,
  sectionImages,
  homeHero,
  businessPillars,
  services,
  industries,
  processSteps,
  deliveryArtifacts,
  caseStudies,
  testimonials,
  clientLogos,
  clientReviews,
  engagementModels,
  trustMarks,
  privacySections,
  termsSections,
  securitySections,
};

const SiteContentContext = createContext(null);

function isObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function mergeWithDefaults(defaultValue, incomingValue) {
  if (Array.isArray(defaultValue)) {
    return Array.isArray(incomingValue) ? incomingValue : defaultValue;
  }

  if (isObject(defaultValue)) {
    const merged = {};
    Object.keys(defaultValue).forEach((key) => {
      merged[key] = mergeWithDefaults(defaultValue[key], incomingValue?.[key]);
    });
    return merged;
  }

  return incomingValue ?? defaultValue;
}

function loadStoredContent(key) {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function storeContent(key, value) {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
}

function removeStoredContent(key) {
  if (typeof window === 'undefined') {
    return;
  }
  window.localStorage.removeItem(key);
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    const storedPublished = loadStoredContent(PUBLISHED_CONTENT_KEY);
    return mergeWithDefaults(defaultSiteContent, storedPublished);
  });

  const [publishedAt, setPublishedAt] = useState(() => {
    if (typeof window === 'undefined') {
      return null;
    }
    return window.localStorage.getItem(PUBLISHED_AT_KEY);
  });

  const publishContent = (nextContent) => {
    const merged = mergeWithDefaults(defaultSiteContent, nextContent);
    const now = new Date().toISOString();
    setContent(merged);
    setPublishedAt(now);
    storeContent(PUBLISHED_CONTENT_KEY, merged);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(PUBLISHED_AT_KEY, now);
    }
  };

  const resetPublishedContent = () => {
    setContent(defaultSiteContent);
    setPublishedAt(null);
    removeStoredContent(PUBLISHED_CONTENT_KEY);
    removeStoredContent(PUBLISHED_AT_KEY);
  };

  const saveDraft = (draftContent) => {
    const merged = mergeWithDefaults(defaultSiteContent, draftContent);
    storeContent(DRAFT_CONTENT_KEY, merged);
  };

  const loadDraft = () => {
    const storedDraft = loadStoredContent(DRAFT_CONTENT_KEY);
    return storedDraft ? mergeWithDefaults(defaultSiteContent, storedDraft) : null;
  };

  const clearDraft = () => {
    removeStoredContent(DRAFT_CONTENT_KEY);
  };

  const contextValue = useMemo(
    () => ({
      content,
      publishedAt,
      publishContent,
      resetPublishedContent,
      saveDraft,
      loadDraft,
      clearDraft,
      defaultSiteContent,
    }),
    [content, publishedAt],
  );

  return createElement(SiteContentContext.Provider, { value: contextValue }, children);
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used inside SiteContentProvider');
  }
  return context.content;
}

export function useSiteContentAdmin() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContentAdmin must be used inside SiteContentProvider');
  }
  return context;
}
