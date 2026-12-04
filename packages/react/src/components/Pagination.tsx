import React from "react";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}

export function Pagination({ page, totalPages, onChange, className }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className={className ? `lg-pagination ${className}` : "lg-pagination"}>
      <button
        type="button"
        className="lg-page-btn"
        disabled={page <= 1}
        aria-label="Previous page"
        onClick={() => onChange(Math.max(1, page - 1))}
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className="lg-page-btn"
          aria-current={p === page ? "page" : undefined}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="lg-page-btn"
        disabled={page >= totalPages}
        aria-label="Next page"
        onClick={() => onChange(Math.min(totalPages, page + 1))}
      >
        ›
      </button>
    </nav>
  );
}
