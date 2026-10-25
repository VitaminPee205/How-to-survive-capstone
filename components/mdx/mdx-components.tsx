import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { Callout } from "@/components/mdx/callout";
import { Figure } from "@/components/mdx/figure";
import { KeyTakeaway } from "@/components/mdx/key-takeaway";
import { TemplateCard } from "@/components/mdx/template-card";

function MdxPre(props: ComponentPropsWithoutRef<"pre">) {
  return <pre {...props} tabIndex={0} />;
}

function MdxTable(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-4 overflow-x-auto" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

function MdxLink({
  href,
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & { children?: ReactNode }) {
  const external = href?.startsWith("http");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}

export const mdxComponents = {
  a: MdxLink,
  pre: MdxPre,
  table: MdxTable,
  Callout,
  KeyTakeaway,
  TemplateCard,
  Figure,
};
