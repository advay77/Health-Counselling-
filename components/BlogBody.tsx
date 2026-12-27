import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Renders a post's Markdown. Raw HTML in the text is ignored (react-markdown's default), so a post
// cannot inject scripts or styles into the site.
export function BlogBody({ markdown }: { markdown: string }) {
  return (
    <div className="prose">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const external = href?.startsWith("http") && !href.includes("aatryecounselling.in");
            return (
              <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer nofollow" } : {})}>
                {children}
              </a>
            );
          },
          table: ({ children }) => (
            <div className="prose-table">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {markdown}
      </Markdown>
    </div>
  );
}
