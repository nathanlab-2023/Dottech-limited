import { AdminButton } from '../../components/admin-button';
import { AdminPage } from '../../components/admin-page';

export default function AdminMediaPage() {
  return <AdminPage eyebrow="Workspace" title="Media library" description="Centralize images, documents and other assets used by Dot Tech content and projects." actions={<AdminButton>Upload media</AdminButton>}>
    <section className="mt-8 rounded-[18px] border border-dashed border-white/10 bg-white/[0.02] px-6 py-16 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] bg-dot-green/10 text-2xl text-dot-green">+</div><h2 className="mt-5 text-lg font-semibold text-white">Media library foundation</h2><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-white/40">The route is restored. The next workflow pass will connect uploads, asset metadata, search, folders, replacement and content usage tracking.</p><div className="mt-6 flex justify-center gap-3"><AdminButton>Upload media</AdminButton><AdminButton variant="secondary">Create folder</AdminButton></div></section>
  </AdminPage>;
}
