import React, { useMemo, useState } from "react";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  showLineNumbers?: boolean;
  onCopy?: () => void;
  className?: string;
}

const TOKEN_RE =
  /(\/\/[^\n]*|(?:^|\n)# [^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|#[0-9a-fA-F]{3,8}\b|<\/?[A-Za-z][A-Za-z0-9_]*|\b(?:import|from|export|default|function|return|const|let|var|type|interface|true|false|null|undefined)\b|--[a-zA-Z0-9-]+|\b\d+(?:\.\d+)?(?:px|%|ms|rem|em)?\b)/g;

function highlightLine(line: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = "lg-tok-num";
    if (token.startsWith("//") || token.startsWith("# ") || token.startsWith("\n# ")) {
      cls = "lg-tok-comment";
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) {
      cls = "lg-tok-str";
    } else if (token.startsWith("<")) {
      cls = "lg-tok-type";
    } else if (token.startsWith("--") || token.startsWith("#")) {
      cls = "lg-tok-var";
    } else if (/^(import|from|export|default|function|return|const|let|var|type|interface|true|false|null|undefined)$/.test(token)) {
      cls = "lg-tok-kw";
    }
    parts.push(
      <span key={match.index} className={cls}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }
  return parts.length ? parts : ["\u00A0"];
}

export function CodeBlock({
  code,
  language = "tsx",
  title,
  showLineNumbers = true,
  onCopy,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = useMemo(() => code.split("\n"), [code]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    onCopy?.();
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={className ? `lg-codeblock ${className}` : "lg-codeblock"}>
      {/* macOS 27 Floating Capsule Header Row (No Rigid Full-Width Bar or Straight Divider!) */}
      <div className="lg-codeblock-head">
        <span className="lg-codeblock-pill">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.72 }}>
            <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" />
          </svg>
          <span>{title ?? language}</span>
        </span>
        <button type="button" className="lg-codeblock-copy" onClick={handleCopy}>
          {copied ? (
            <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.5 7.4l2.8 2.8 6-6.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5.5" y="5.5" width="8" height="8" rx="2" />
              <path d="M10.5 5.5V4a1.5 1.5 0 0 0-1.5-1.5H4A1.5 1.5 0 0 0 2.5 4v5A1.5 1.5 0 0 0 4 10.5h1.5" />
            </svg>
          )}
          <span>{copied ? "Copied ✓" : "Copy"}</span>
        </button>
      </div>

      <pre>
        <code>
          {lines.map((line, i) => (
            <span key={i} className="lg-code-line">
              {showLineNumbers && (
                <span className="lg-code-ln" aria-hidden="true">
                  {i + 1}
                </span>
              )}
              <span className="lg-code-txt">{highlightLine(line)}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
