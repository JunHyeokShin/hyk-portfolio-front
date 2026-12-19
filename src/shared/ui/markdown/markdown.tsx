import { MDXRemote, type MDXRemoteOptions } from "next-mdx-remote-client/rsc";
import type { ComponentProps } from "react";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import { RevealText } from "@/shared/ui/reveal-text";
import { Status } from "@/shared/ui/status";

import { expressiveCode, ExpressiveCodeScript } from "./expressive-code";
import { MarkdownArticle } from "./markdown-article";
import styles from "./markdown.module.css";

export function Markdown({ source }: { source: string }) {
  return (
    <>
      <MarkdownArticle>
        <MDXRemote source={source} options={options} components={components} onError={MarkdownError} />
      </MarkdownArticle>
      <ExpressiveCodeScript />
    </>
  );
}

const options: MDXRemoteOptions = {
  mdxOptions: {
    format: "md",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug, expressiveCode],
  },
};

const components = { h1: MarkdownHeading1, a: MarkdownLink, table: MarkdownTable, input: MarkdownInput };

function MarkdownHeading1({ children, ...props }: ComponentProps<"h1">) {
  return (
    <h1 {...props}>
      <RevealText>{children}</RevealText>
    </h1>
  );
}

function MarkdownLink({ href = "", ...props }: ComponentProps<"a">) {
  if (href.startsWith("#")) {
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

function MarkdownInput(props: ComponentProps<"input">) {
  return (
    <>
      <input {...props} />
      {props.type === "checkbox" && props.checked && (
        <svg className={styles.checkIcon} viewBox="0 0 32 32" aria-hidden="true">
          <path
            d="M3.26,14.07c3.03,1.82 5.22,3.58 7.22,5.67c3.96,-7.49 9.37,-13.29 16.76,-17.67c0.22,-0.13 0.51,-0.07 0.66,0.14c0.15,0.21 0.11,0.51 -0.09,0.67c-5.62,4.62 -10.52,11.5 -14.76,20.72c-0.03,0.07 -0.08,0.13 -0.13,0.17l-1.2,1c-0.21,0.17 -0.51,0.15 -0.69,-0.05c-2.94,-3.27 -5.75,-6.58 -8.42,-9.92c-0.15,-0.19 -0.15,-0.46 0.01,-0.64c0.16,-0.18 0.43,-0.22 0.63,-0.1z"
            fill="currentColor"
          />
        </svg>
      )}
    </>
  );
}

function MarkdownError({ error }: { error: Error }) {
  console.error(error);
  return <Status role="alert" message="This content can't be displayed." />;
}
