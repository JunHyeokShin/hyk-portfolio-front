import { MDXRemote, type MDXRemoteOptions } from "next-mdx-remote-client/rsc";
import type { ComponentProps } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { Status } from "../status";
import styles from "./markdown.module.css";

export function Markdown({ source }: { source: string }) {
  return (
    <article className={styles.markdown}>
      <MDXRemote source={source} options={options} components={components} onError={MarkdownError} />
    </article>
  );
}

const options: MDXRemoteOptions = {
  mdxOptions: {
    format: "md",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  },
};

const components = { a: MarkdownLink, table: MarkdownTable };

function MarkdownLink({ href = "", ...props }: ComponentProps<"a">) {
  if (/^(#|mailto:|tel:)/.test(href)) {
    return <a href={href} {...props} />;
  }
  return <a href={href} target="_blank" {...props} />;
}

function MarkdownTable(props: ComponentProps<"table">) {
  return (
    <div className={styles.tableWrapper}>
      <table {...props} />
    </div>
  );
}

function MarkdownError({ error }: { error: Error }) {
  console.error(error);
  return <Status role="alert" message="본문을 표시하지 못했습니다." />;
}
