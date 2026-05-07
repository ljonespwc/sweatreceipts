import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="mt-14 font-display text-4xl font-bold leading-tight text-text">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mt-12 font-display text-3xl font-bold leading-tight text-text">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-9 font-display text-2xl font-bold leading-tight text-text">
      {children}
    </h3>
  ),
  p: ({ children }) => (
    <p className="mt-5 text-lg leading-8 text-text-muted">{children}</p>
  ),
  a: ({ children, href }) => (
    <a
      href={href}
      className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:text-primary-hover"
    >
      {children}
    </a>
  ),
  strong: ({ children }) => (
    <strong className="font-bold text-text">{children}</strong>
  ),
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-3 pl-6 text-lg leading-8 text-text-muted">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-5 pl-6 text-lg leading-8 text-text-muted">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-2">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="mt-6 rounded-[8px] border-l-4 border-[oklch(82%_0.055_150)] bg-[oklch(97%_0.018_150)] px-5 py-4 text-text">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="mt-7 overflow-x-auto rounded-[8px] border border-border">
      <table className="w-full min-w-[620px] border-collapse bg-bg text-left text-base">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-surface text-sm uppercase tracking-wide text-text-muted">
      {children}
    </thead>
  ),
  th: ({ children }) => (
    <th className="border-b border-border px-4 py-3 font-bold text-text">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-border px-4 py-4 align-top text-text-muted">
      {children}
    </td>
  ),
  code: ({ children }) => (
    <code className="rounded bg-surface px-1.5 py-0.5 text-sm text-text">
      {children}
    </code>
  ),
};

export default function BlogMarkdown({ content }: { content: string }) {
  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
      {content}
    </ReactMarkdown>
  );
}
