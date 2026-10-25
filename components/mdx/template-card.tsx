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
      className="not-prose border-border bg-card hover:border-primary/30 hover:bg-muted/40 my-6 flex items-start gap-4 rounded-2xl border p-4 shadow-sm transition-colors"
    >
      <span className="bg-primary/10 text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
        <FileText aria-hidden="true" className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-semibold">{title}</span>
        <span className="text-muted-foreground mt-1 block text-xs leading-relaxed">
          {description}
        </span>
        <span className="text-primary mt-2 inline-flex items-center gap-1.5 text-xs font-medium">
          {cta}
          <Download aria-hidden="true" className="size-3" />
        </span>
      </span>
    </a>
  );
}
