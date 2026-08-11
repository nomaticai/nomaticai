import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

/** Brand-styled Markdown renderer for tool output and blog content. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-nomatic max-w-none text-nomatic-navy/90">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (p) => <h1 className="font-headline-lg text-2xl font-bold text-nomatic-navy mt-6 mb-3" {...p} />,
          h2: (p) => <h2 className="font-headline-lg-mobile text-xl font-bold text-nomatic-navy mt-6 mb-3" {...p} />,
          h3: (p) => <h3 className="text-lg font-semibold text-nomatic-navy mt-4 mb-2" {...p} />,
          p: (p) => <p className="mb-4 leading-relaxed" {...p} />,
          ul: (p) => <ul className="list-disc pl-6 mb-4 space-y-1" {...p} />,
          ol: (p) => <ol className="list-decimal pl-6 mb-4 space-y-1" {...p} />,
          li: (p) => <li className="leading-relaxed" {...p} />,
          strong: (p) => <strong className="font-semibold text-nomatic-navy" {...p} />,
          a: (p) => <a className="text-secondary underline" {...p} />,
          code: (p) => (
            <code className="bg-nomatic-mint-light text-nomatic-navy px-1.5 py-0.5 rounded text-sm font-mono" {...p} />
          ),
          table: (p) => (
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse" {...p} />
            </div>
          ),
          th: (p) => <th className="border border-nomatic-navy/10 bg-nomatic-mint-light px-3 py-2 text-left font-semibold" {...p} />,
          td: (p) => <td className="border border-nomatic-navy/10 px-3 py-2 align-top" {...p} />,
          blockquote: (p) => <blockquote className="border-l-4 border-nomatic-mint pl-4 italic text-nomatic-navy/70 my-4" {...p} />,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
