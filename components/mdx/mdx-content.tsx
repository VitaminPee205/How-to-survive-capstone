import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import type { Pluggable } from "unified";

import { mdxComponents } from "@/components/mdx/mdx-components";

const rehypePlugins: Pluggable[] = [
  rehypeSlug,
  [
    rehypeAutolinkHeadings,
    {
      behavior: "append",
      properties: {
        className: ["heading-anchor"],
        ariaHidden: true,
        tabIndex: -1,
      },
      content: { type: "text", value: "#" },
    },
  ],
];

const options = {
  // Content is local, version-controlled MDX authored by the site owner.
  blockJS: true,
  mdxOptions: {
    remarkPlugins: [remarkGfm],
    rehypePlugins,
  },
};

export function MdxContent({ source }: { source: string }) {
  return <MDXRemote source={source} components={mdxComponents} options={options} />;
}
