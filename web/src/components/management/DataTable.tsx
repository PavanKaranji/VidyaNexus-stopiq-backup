import { useMemo } from 'react';

export interface Column<T> {
  key: keyof T | string;
  label: string;
  sortable?: boolean;
  className?: string;
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  sortKey: string | null;
  sortDirection: 'asc' | 'desc';
  onSort: (key: string) => void;
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  emptyMessage?: string;
}

function DataTable<T extends Record<string, any>>({
  columns,
  data,
  sortKey,
  sortDirection,
  onSort,
  page,
  pageSize,
  total,
  onPageChange,
  emptyMessage = 'No records found.'
}: DataTableProps<T>) {
  const totalPages = useMemo(() => Math.ceil(total / pageSize) || 1, [total, pageSize]);

  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return;
    onSort(String(column.key));
  };

  const renderSortIcon = (column: Column<T>) => {
    if (!column.sortable) return null;
    const isActive = sortKey === column.key;
    return (
      <span className="ml-2 text-xs text-gray-400">
        {isActive ? (sortDirection === 'asc' ? '▲' : '▼') : '↕'}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  onClick={() => handleSort(column)}
                  className={`px-4 py-3 text-left text-sm font-semibold text-gray-600 uppercase tracking-wider ${
                    column.sortable ? 'cursor-pointer select-none' : ''
                  } ${column.className ?? ''}`}
                >
                  <div className="flex items-center">
                    {column.label}
                    {renderSortIcon(column)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-6 py-10 text-center text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="hover:bg-blue-50/50 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={String(column.key)} className={`px-4 py-4 text-sm text-gray-700 ${column.className ?? ''}`}>
                      {column.render ? column.render(row) : row[column.key as keyof T]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-4 py-4 gap-3 border-t border-gray-100 bg-gray-50">
        <p className="text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-700">{Math.min(total, (page - 1) * pageSize + 1)}</span> to{' '}
          <span className="font-semibold text-gray-700">{Math.min(total, page * pageSize)}</span> of{' '}
          <span className="font-semibold text-gray-700">{total}</span> entries
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onPageChange(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 text-gray-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <div className="px-3 py-1.5 text-sm font-semibold text-gray-600">
            {page} / {totalPages}
          </div>
          <button
            onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-3 py-1.5 text-sm rounded-lg border border-gray-300 text-gray-600 hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default DataTable;
