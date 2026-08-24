import { AdminButton } from '../../components/admin-button';
import { AdminPage } from '../../components/admin-page';

const services = [
  { name: 'Web development', description: 'Websites, web applications and platform builds.' },
  { name: 'Brand and design', description: 'Brand systems, visual identity and creative production.' },
  { name: 'Automation and integrations', description: 'Business workflow automation and system integrations.' },
  { name: 'Infrastructure', description: 'Hosting, deployment, networking and managed infrastructure.' },
];

export default function AdminServicesPage() {
  return <AdminPage eyebrow="Workspace" title="Services" description="Manage the services presented across the public site and used as service interests in commercial workflows." actions={<AdminButton>Add service</AdminButton>}><section className="mt-8 grid gap-4 md:grid-cols-2">{services.map((service) => <article key={service.name} className="rounded-[18px] border border-white/10 bg-white/[0.025] p-6"><div className="flex items-start justify-between gap-4"><div><h2 className="text-lg font-semibold text-white">{service.name}</h2><p className="mt-2 text-sm leading-6 text-white/45">{service.description}</p></div><span className="rounded-full bg-dot-green/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-dot-green">Active</span></div><div className="mt-6 flex gap-2"><AdminButton variant="secondary">Edit</AdminButton><AdminButton variant="secondary">View usage</AdminButton></div></article>)}</section></AdminPage>;
}
