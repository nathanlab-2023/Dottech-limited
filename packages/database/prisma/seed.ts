import { UserRole } from '@prisma/client';
import { hashPassword } from '@dottech/auth';
import { getDatabase } from '../src';

const services = [
  { slug: 'technology-infrastructure', number: '01', title: 'Technology Infrastructure & Systems Integration', shortTitle: 'Infrastructure', summary: 'Enterprise connectivity, resilient infrastructure and systems that keep operations reliable.', description: 'From structured cabling and secure connectivity to server, storage and lifecycle management, Dot Tech helps organizations build the technical foundations for stable growth.', capabilities: ['Enterprise Network Design & Deployment', 'Structured Cabling Systems', 'Data Centre Design & Setup', 'Server & Storage Solutions', 'CCTV Surveillance Systems', 'Access Control & Biometric Systems', 'Point of Sale (POS) Systems', 'Enterprise Hardware Supply', 'Internet & Connectivity Solutions', 'IoT Device Deployment', 'Systems Integration', 'Infrastructure Upgrades', 'Hardware Lifecycle Management'] },
  { slug: 'software-cloud-digital', number: '02', title: 'Software, Cloud & Digital Solutions', shortTitle: 'Software & Cloud', summary: 'Custom digital systems and cloud architecture that reduce friction and improve service delivery.', description: 'We design and implement software, digital transformation and cloud strategies that help teams automate processes, modernize operations and unlock better visibility.', capabilities: ['Custom Software Development', 'Mobile Applications', 'ERP Solutions', 'CRM Systems', 'Business Process Automation', 'Systems Integration', 'API Development', 'Cloud Migration', 'Cloud Infrastructure Management', 'Multi-Cloud Solutions', 'Software Licensing', 'Digital Transformation Consulting'] },
  { slug: 'artificial-intelligence-data', number: '03', title: 'Artificial Intelligence & Data Solutions', shortTitle: 'AI & Data', summary: 'Data and AI strategies that turn information into action and measurable business value.', description: 'Dot Tech helps teams use analytics, AI assistants and business intelligence to improve forecasting, decision-making and operational performance.', capabilities: ['Artificial Intelligence Solutions', 'Machine Learning Applications', 'Business Intelligence Dashboards', 'Data Analytics', 'Data Warehousing', 'AI Assistants', 'Predictive Analytics', 'Workflow Automation'] },
  { slug: 'cybersecurity', number: '04', title: 'Cybersecurity Solutions', shortTitle: 'Cybersecurity', summary: 'Security frameworks and operational resilience programs that protect critical information assets.', description: 'We support organizations through risk assessments, monitoring, governance and response planning so they can operate securely in changing environments.', capabilities: ['Security Risk Assessments', 'Penetration Testing', 'Identity & Access Management', 'Endpoint Security', 'Security Monitoring', 'Governance & Compliance Advisory', 'Digital Forensics', 'Incident Response', 'Security Awareness Training'] },
  { slug: 'interior-design', number: '05', title: 'Interior Design & Smart Workplace Solutions', shortTitle: 'Interior Design', summary: 'Technology-enabled interior spaces that bring design, workplace experience and infrastructure together.', description: 'We design modern commercial interiors and smart workplaces where space planning, furniture, ICT infrastructure, security and technology fit-outs work as one connected environment.', capabilities: ['Commercial Interior Design', 'Office Space Planning', 'Workspace Layout Design', 'Office Furniture Supply & Installation', 'Boardroom Design', 'Reception & Client Areas', 'Server Room Planning', 'ICT Room Design', 'Cable Ducting & Trunking', 'Structured Cable Management', 'Smart Office Integration', 'Workplace Renovations', 'Technology Fit-Outs'] },
  { slug: 'technical-training', number: '06', title: 'Technical Training & Capacity Development', shortTitle: 'Training & Capacity', summary: 'Hands-on learning experiences and capacity programs that build long-term digital confidence.', description: 'We deliver targeted technical training, executive briefings and custom capacity-building programs that help teams adopt technology with clarity and confidence.', capabilities: ['Professional Technical Certification Programs', 'End-User Training', 'Executive Technology Briefings', 'Technology Adoption Programs', 'Cybersecurity Awareness Training', 'Corporate Technical Workshops', 'Customized Capacity Building Programs'] },
] as const;

const industries = [
  { slug: 'government-public-sector', title: 'Government & Public Sector', summary: 'Public service continuity, secure digital operations and technology modernization.', description: 'Public institutions require secure, resilient operations and dependable digital service delivery. Dot Tech helps align infrastructure, cybersecurity and transformation priorities with mission outcomes.', focus: ['Infrastructure resilience', 'Cybersecurity', 'Digital service modernization', 'Training & adoption'] },
  { slug: 'corporate-enterprise', title: 'Corporate & Enterprise', summary: 'Integrated operations, digital productivity and workplace modernization for growing organizations.', description: 'Corporate teams need stronger collaboration, better systems and safer operations. We connect software, workplace, infrastructure and data programs to support business growth.', focus: ['Workplace integration', 'Business systems', 'Automation', 'Operational intelligence'] },
  { slug: 'hospitality', title: 'Hospitality', summary: 'Connected guest experiences, resilient infrastructure and technology-enabled hospitality environments.', description: 'Hotels, restaurants and hospitality operators depend on reliable connectivity, secure infrastructure, smart workplaces and seamless guest-facing technology. Dot Tech brings these disciplines together.', focus: ['Smart hospitality', 'Connectivity & Wi-Fi', 'Security & surveillance', 'Interior & technology fit-outs'] },
  { slug: 'ngos-development-organizations', title: 'NGOs & Development Organizations', summary: 'Technology foundations that support field operations, collaboration, accountability and sustainable delivery.', description: 'NGOs and development organizations need technology that works across teams, locations and programs. Dot Tech supports secure infrastructure, digital systems, connectivity and capacity development.', focus: ['Field connectivity', 'Digital transformation', 'Cybersecurity', 'Capacity development'] },
  { slug: 'bfsi', title: 'Banking, Financial Services & Insurance (BFSI)', summary: 'Secure, resilient and well-governed technology environments for regulated financial operations.', description: 'BFSI organizations require dependable infrastructure, strong security, data visibility and technology operating models that support continuity and governance.', focus: ['Cybersecurity', 'Infrastructure reliability', 'Data & analytics', 'Governance readiness'] },
  { slug: 'healthcare', title: 'Healthcare', summary: 'Secure, dependable technology environments that support patient and operational continuity.', description: 'Healthcare requires integrated systems, resilient infrastructure and secure, user-friendly technology. Dot Tech supports healthcare operations with dependable delivery.', focus: ['Secure infrastructure', 'Systems integration', 'Connectivity', 'Compliance-oriented design'] },
  { slug: 'education', title: 'Education', summary: 'Digital infrastructure and learning-focused technology adoption for modern education.', description: 'Educational teams need technology that supports learning, operations and secure access. We help align digital capability with student, staff and institutional needs.', focus: ['Connectivity', 'Smart workplace design', 'Digital transformation', 'Capacity development'] },
  { slug: 'manufacturing', title: 'Manufacturing', summary: 'Operational visibility, automation and infrastructure built around continuity and productivity.', description: 'Manufacturing businesses depend on connected systems, reliable infrastructure and actionable data. Dot Tech helps connect plant operations with the technology needed to scale.', focus: ['Automation', 'IoT', 'Data visibility', 'Infrastructure modernization'] },
  { slug: 'smes-growing-businesses', title: 'SMEs & Growing Businesses', summary: 'Scalable digital foundations that support expansion without unnecessary complexity.', description: 'Growing businesses need practical technology foundations that can evolve with their operations. Dot Tech combines infrastructure, software, security and advisory support around business priorities.', focus: ['Scalable systems', 'Cloud adoption', 'Cybersecurity', 'Digital productivity'] },
] as const;

const serviceIndustryMap: Record<string, string[]> = {
  'technology-infrastructure': ['government-public-sector', 'corporate-enterprise', 'hospitality', 'ngos-development-organizations', 'bfsi', 'healthcare', 'education', 'manufacturing', 'smes-growing-businesses'],
  'software-cloud-digital': ['government-public-sector', 'corporate-enterprise', 'hospitality', 'ngos-development-organizations', 'bfsi', 'healthcare', 'education', 'manufacturing', 'smes-growing-businesses'],
  'artificial-intelligence-data': ['corporate-enterprise', 'bfsi', 'healthcare', 'manufacturing', 'government-public-sector', 'smes-growing-businesses'],
  cybersecurity: ['government-public-sector', 'corporate-enterprise', 'ngos-development-organizations', 'bfsi', 'healthcare', 'education', 'manufacturing', 'smes-growing-businesses'],
  'interior-design': ['corporate-enterprise', 'hospitality', 'ngos-development-organizations', 'bfsi', 'government-public-sector', 'smes-growing-businesses'],
  'technical-training': ['government-public-sector', 'corporate-enterprise', 'ngos-development-organizations', 'education', 'healthcare', 'smes-growing-businesses'],
};

async function main() {
  const prisma = getDatabase();
  const email = process.env.ADMIN_SEED_EMAIL ?? 'admin@dottech.com';
  const password = process.env.ADMIN_SEED_PASSWORD;
  if (!password) throw new Error('ADMIN_SEED_PASSWORD must be configured before seeding.');

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: 'Dot Tech Administrator', passwordHash: await hashPassword(password), role: UserRole.ADMINISTRATOR },
  });

  const industryIds = new Map<string, string>();
  for (const [sortOrder, industry] of industries.entries()) {
    const record = await prisma.industry.upsert({
      where: { slug: industry.slug },
      update: { title: industry.title, summary: industry.summary, description: industry.description, focus: industry.focus, active: true, sortOrder },
      create: { ...industry, focus: industry.focus, sortOrder },
    });
    industryIds.set(industry.slug, record.id);
  }

  const serviceIds = new Map<string, string>();
  for (const [sortOrder, service] of services.entries()) {
    const record = await prisma.service.upsert({
      where: { slug: service.slug },
      update: { number: service.number, title: service.title, shortTitle: service.shortTitle, summary: service.summary, description: service.description, capabilities: service.capabilities, active: true, sortOrder },
      create: { ...service, capabilities: service.capabilities, sortOrder },
    });
    serviceIds.set(service.slug, record.id);
  }

  for (const service of services) {
    const serviceId = serviceIds.get(service.slug);
    if (!serviceId) continue;
    for (const industrySlug of serviceIndustryMap[service.slug] ?? []) {
      const industryId = industryIds.get(industrySlug);
      if (industryId) await prisma.serviceIndustry.upsert({ where: { serviceId_industryId: { serviceId, industryId } }, update: {}, create: { serviceId, industryId } });
    }
  }
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
