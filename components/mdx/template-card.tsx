import { Download, FileText } from "lucide-react";

export function TemplateCard({
  title,
  description,
  href,
  cta = "Download template",
}: {
  title: string;
  description: string;
  href: string;
  cta?: string;
}) {
  return (
    <a
      href={href}
      download
      className="not-prose border-t-coral border-border bg-background hover:border-foreground my-6 flex items-start gap-4 border border-t-4 p-4 transition-colors"
    >
      <span className="border-border bg-card text-primary flex size-10 shrink-0 items-center justify-center rounded-lg border">
        <FileText aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="font-display block text-sm font-bold">{title}</span>
        <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
          {description}
        </span>
        <span className="text-primary mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-bold">
          {cta}
          <Download aria-hidden="true" className="size-3" />
        </span>
      </span>
    </a>
  );
}
