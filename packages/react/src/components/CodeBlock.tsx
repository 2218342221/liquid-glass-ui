import React, { useMemo, useState } from "react";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  onCopy?: () => void;
  className?: string;
}

const TOKEN_RE =
  /(\/\/[^\n]*|(?:^|\n)# [^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|#[0-9a-fA-F]{3,8}\b|\b(?:import|from|export|default|function|return|const|let|var|type|interface|true|false|null|undefined)\b|--[a-zA-Z0-9-]+|\b[A-Z][a-zA-Z0-9_]*\b|\b\d+(?:\.\d+)?(?:px|%|ms|rem|em)?\b)/g;

function highlightCode(code: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const token = match[0];
    let cls = "lg-tok-num";
    if (token.startsWith("//") || token.startsWith("# ") || token.startsWith("\n# ")) cls = "lg-tok-comment";
    else if (token.startsWith('"') || token.startsWith("'") || token.startsWith("`")) cls = "lg-tok-str";
    else if (token.startsWith("--") || token.startsWith("#")) cls = "lg-tok-var";
    else if (/^[A-Z]/.test(token)) cls = "lg-tok-type";
    else if (/^(import|from|export|default|function|return|const|let|var|type|interface|true|false|null|undefined)$/.test(token)) {
      cls = "lg-tok-kw";
    }
    parts.push(
      <span key={match.index} className={cls}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }
  return parts;
}

export function CodeBlock({ code, language = "tsx", title, onCopy, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const highlighted = useMemo(() => highlightCode(code), [code]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    onCopy?.();
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={className ? `lg-codeblock ${className}` : "lg-codeblock"}>
      <div className="lg-codeblock-head">
        <span className="lg-codeblock-title">
          <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.7 }}>
            <path d="M5.5 4.5L2 8l3.5 3.5M10.5 4.5L14 8l-3.5 3.5" />
          </svg>
          <span>{title ?? language}</span>
        </span>
        <button type="button" className="lg-codeblock-copy" onClick={handleCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{highlighted}</code>
      </pre>
    </div>
  );
}
