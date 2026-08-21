export type ServiceItem = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  industries: string[];
};

export const services: ServiceItem[] = [
  {
    slug: 'technology-infrastructure',
    number: '01',
    title: 'Technology Infrastructure & Systems Integration',
    shortTitle: 'Infrastructure',
    summary: 'Enterprise connectivity, resilient infrastructure and systems that keep operations reliable.',
    description: 'From structured cabling and secure connectivity to server, storage and lifecycle management, Dot Tech helps organizations build the technical foundations for stable growth.',
    capabilities: ['Enterprise Network Design & Deployment', 'Structured Cabling Systems', 'Data Centre Design & Setup', 'Server & Storage Solutions', 'CCTV Surveillance Systems', 'Access Control & Biometric Systems', 'Point of Sale (POS) Systems', 'Enterprise Hardware Supply', 'Internet & Connectivity Solutions', 'IoT Device Deployment', 'Systems Integration', 'Infrastructure Upgrades', 'Hardware Lifecycle Management'],
    industries: ['Government & Public Institutions', 'Corporate Organizations', 'Commercial Enterprises'],
  },
  {
    slug: 'software-cloud-digital',
    number: '02',
    title: 'Software, Cloud & Digital Solutions',
    shortTitle: 'Software & Cloud',
    summary: 'Custom digital systems and cloud architecture that reduce friction and improve service delivery.',
    description: 'We design and implement software, digital transformation and cloud strategies that help teams automate processes, modernize operations and unlock better visibility.',
    capabilities: ['Custom Software Development', 'Mobile Applications', 'ERP Solutions', 'CRM Systems', 'Business Process Automation', 'Systems Integration', 'API Development', 'Cloud Migration', 'Cloud Infrastructure Management', 'Multi-Cloud Solutions', 'Software Licensing', 'Digital Transformation Consulting'],
    industries: ['Corporate Organizations', 'SMEs & Growing Businesses', 'Financial Institutions'],
  },
  {
    slug: 'artificial-intelligence-data',
    number: '03',
    title: 'Artificial Intelligence & Data Solutions',
    shortTitle: 'AI & Data',
    summary: 'Data and AI strategies that turn information into action and measurable business value.',
    description: 'Dot Tech helps teams use analytics, AI assistants and business intelligence to improve forecasting, decision-making and operational performance.',
    capabilities: ['Artificial Intelligence Solutions', 'Machine Learning Applications', 'Business Intelligence Dashboards', 'Data Analytics', 'Data Warehousing', 'AI Assistants', 'Predictive Analytics', 'Workflow Automation'],
    industries: ['Healthcare Providers', 'Financial Institutions', 'Manufacturing Companies'],
  },
  {
    slug: 'cybersecurity',
    number: '04',
    title: 'Cybersecurity Solutions',
    shortTitle: 'Cybersecurity',
    summary: 'Security frameworks and operational resilience programs that protect critical information assets.',
    description: 'We support organizations through risk assessments, monitoring, governance and response planning so they can operate securely in changing environments.',
    capabilities: ['Security Risk Assessments', 'Penetration Testing', 'Identity & Access Management', 'Endpoint Security', 'Security Monitoring', 'Governance & Compliance Advisory', 'Digital Forensics', 'Incident Response', 'Security Awareness Training'],
    industries: ['Government & Public Institutions', 'Financial Institutions', 'Telecommunications Companies'],
  },
  {
    slug: 'smart-workplace',
    number: '05',
    title: 'Smart Workplace Design & Interior Solutions',
    shortTitle: 'Smart Workplace',
    summary: 'Technology-enabled workspaces that improve productivity, collaboration and employee experience.',
    description: 'Dot Tech designs connected office environments, equitable workspaces and fit-outs that align technology with how people work today.',
    capabilities: ['Office Space Planning', 'Interior Design', 'Workspace Layout Design', 'Office Furniture Supply & Installation', 'Server Room Planning', 'ICT Room Design', 'Cable Ducting & Trunking', 'Structured Cable Management', 'Boardroom Design', 'Smart Office Integration', 'Workplace Renovations', 'Technology Fit-Outs'],
    industries: ['Corporate Organizations', 'Hospitality Industry', 'Commercial Enterprises'],
  },
  {
    slug: 'technical-training',
    number: '06',
    title: 'Technical Training & Capacity Development',
    shortTitle: 'Training & Capacity',
    summary: 'Hands-on learning experiences and capacity programs that build long-term digital confidence.',
    description: 'We deliver targeted technical training, executive briefings and custom capacity-building programs that help teams adopt technology with clarity and confidence.',
    capabilities: ['Professional Technical Certification Programs', 'End-User Training', 'Executive Technology Briefings', 'Technology Adoption Programs', 'Cybersecurity Awareness Training', 'Corporate Technical Workshops', 'Customized Capacity Building Programs'],
    industries: ['Educational Institutions', 'NGOs & Development Organizations', 'Government & Public Institutions'],
  },
];

export type IndustryItem = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  focus: string[];
};

export const industries: IndustryItem[] = [
  {
    slug: 'government-public-institutions',
    title: 'Government & Public Institutions',
    summary: 'Public service continuity, secure digital operations and technology modernization.',
    description: 'Public institutions require secure, resilient operations and dependable digital service delivery. Dot Tech helps align infrastructure, cybersecurity and transformation priorities with mission outcomes.',
    focus: ['Infrastructure resilience', 'Cybersecurity', 'Digital service modernization', 'Training & adoption'],
  },
  {
    slug: 'corporate-organizations',
    title: 'Corporate Organizations',
    summary: 'Integrated operations, digital productivity and workplace modernization for growing companies.',
    description: 'Corporate teams need stronger collaboration, better systems and safer operations. We connect software, workplace, infrastructure and data programs to support business growth.',
    focus: ['Workplace integration', 'Business systems', 'Automation', 'Operational intelligence'],
  },
  {
    slug: 'financial-institutions',
    title: 'Financial Institutions',
    summary: 'Strong governance, compliance-ready systems and secure digital operations.',
    description: 'Financial environments require robust security, reliable infrastructure and well-governed technology operating models. Dot Tech helps support continuity and trust.',
    focus: ['Cybersecurity', 'Infrastructure reliability', 'Data solutions', 'Governance readiness'],
  },
  {
    slug: 'educational-institutions',
    title: 'Educational Institutions',
    summary: 'Digital infrastructure and learning-focused technology adoption for modern education.',
    description: 'Educational teams need technology that supports learning, operations and secure access. We help align digital capability with student, staff and institutional needs.',
    focus: ['Connectivity', 'Smart workplace design', 'Digital transformation', 'Capacity development'],
  },
  {
    slug: 'healthcare-providers',
    title: 'Healthcare Providers',
    summary: 'Secure, dependable technology environments that support patient and operational continuity.',
    description: 'Healthcare requires integrated systems, resilient infrastructure and secure, user-friendly technology. Dot Tech supports healthcare operations with dependable delivery.',
    focus: ['Secure infrastructure', 'Systems integration', 'Connectivity', 'Compliance-oriented design'],
  },
  {
    slug: 'manufacturing-companies',
    title: 'Manufacturing Companies',
    summary: 'Operational visibility, automation and infrastructure built around continuity and productivity.',
    description: 'Manufacturing businesses depend on connected systems, reliable infrastructure and actionable data. Dot Tech helps connect plant operations with the technology needed to scale.',
    focus: ['Automation', 'IoT', 'Data visibility', 'Infrastructure modernization'],
  },
];

export function findServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
