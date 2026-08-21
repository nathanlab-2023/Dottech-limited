import { version } from "@/package.json";


const Footer = async () => {
  return (
    <footer className="flex min-h-10 w-full items-center justify-between border-t px-5 py-3 text-xs text-muted-foreground">
      <div className="flex items-center gap-3">
        <img src="/brand/dot-tech-mark.svg" alt="Dot Tech" className="h-5 w-5" />
        <span>{process.env.NEXT_PUBLIC_APP_NAME || "Dot Tech CRM"} - v{version}</span>
      </div>
      <span>One Partner. Complete Solutions.</span>
    </footer>
  );
};

export default Footer;
