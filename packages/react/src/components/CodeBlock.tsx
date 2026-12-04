import React, { useState } from "react";

export interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
  onCopy?: () => void;
  className?: string;
}

export function CodeBlock({ code, language = "tsx", title, onCopy, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    onCopy?.();
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={className ? `lg-codeblock ${className}` : "lg-codeblock"}>
      <div className="lg-codeblock-head">
        <span>{title ?? language}</span>
        <button type="button" className="lg-codeblock-copy" onClick={handleCopy}>
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
