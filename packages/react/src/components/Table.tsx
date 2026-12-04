import React from "react";

export interface TableColumn<T> {
  key: string;
  header: React.ReactNode;
  render: (row: T, index: number) => React.ReactNode;
  width?: string | number;
}

export interface TableProps<T> {
  columns: ReadonlyArray<TableColumn<T>>;
  rows: ReadonlyArray<T>;
  getRowKey?: (row: T, index: number) => string;
  hoverable?: boolean;
  className?: string;
}

export function Table<T>({ columns, rows, getRowKey, hoverable = true, className }: TableProps<T>) {
  return (
    <div className={className ? `lg-table-wrap ${className}` : "lg-table-wrap"}>
      <table className="lg-table" data-hoverable={hoverable ? "true" : "false"}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} style={col.width ? { width: col.width } : undefined}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={getRowKey ? getRowKey(row, idx) : idx}>
              {columns.map((col) => (
                <td key={col.key}>{col.render(row, idx)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
