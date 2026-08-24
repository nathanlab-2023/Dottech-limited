import { AdminButton } from '../../components/admin-button';
import { AdminPage } from '../../components/admin-page';

const industries = ['Construction', 'Professional services', 'Technology', 'Healthcare', 'Education', 'Retail'];

export default function AdminIndustriesPage() {
  return <AdminPage eyebrow="Administration" title="Industries" description="Maintain the industry taxonomy used by organizations, lead qualification and reporting." actions={<AdminButton>Add industry</AdminButton>}><section className="mt-8 overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.025]"><div className="border-b border-white/10 px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">Industry directory</div><div className="divide-y divide-white/10">{industries.map((industry) => <div key={industry} className="flex items-center justify-between gap-4 px-5 py-4"><span className="text-sm text-white/70">{industry}</span><AdminButton variant="secondary">Edit</AdminButton></div>)}</div></section></AdminPage>;
}
