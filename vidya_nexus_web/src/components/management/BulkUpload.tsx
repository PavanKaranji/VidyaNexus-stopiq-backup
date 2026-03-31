import { useMemo, useState } from 'react';

export interface BulkUploadError {
  row: number;
  reason: string;
  raw: Record<string, string>;
}

export interface BulkUploadProps<T> {
  entityName: string;
  expectedHeaders: string[];
  sampleData: Record<string, string>[];
  onRecordsReady: (records: T[]) => void;
  validator: (row: Record<string, string>, index: number) => { isValid: boolean; reason?: string; record?: T };
  renderPreviewRow: (record: T, index: number) => React.ReactNode;
}

const formatHeaderLabel = (header: string) =>
  header
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b\w/g, (char) => char.toUpperCase());

let xlsxModule: any;

async function loadXlsx() {
  if (xlsxModule) return xlsxModule;
  if (typeof window === 'undefined') {
    throw new Error('XLSX parsing is available in the browser environment only.');
  }
  try {
    xlsxModule = await import('https://cdn.jsdelivr.net/npm/xlsx@0.18.5/+esm');
    return xlsxModule;
  } catch (error) {
    throw new Error('Unable to load XLSX parser. Please check your network or use CSV upload.');
  }
}

function BulkUpload<T>({
  entityName,
  expectedHeaders,
  sampleData,
  onRecordsReady,
  validator,
  renderPreviewRow
}: BulkUploadProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [preview, setPreview] = useState<T[]>([]);
  const [errors, setErrors] = useState<BulkUploadError[]>([]);
  const [successCount, setSuccessCount] = useState<number | null>(null);
  const [templateError, setTemplateError] = useState<string | null>(null);

  const headersDisplay = useMemo(() => expectedHeaders.join(', '), [expectedHeaders]);

  const resetState = () => {
    setPreview([]);
    setErrors([]);
    setSuccessCount(null);
    setFileName('');
    setTemplateError(null);
  };

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setFileName(file.name);

    try {
      const extension = file.name.split('.').pop()?.toLowerCase();
      let rows: Record<string, string>[] = [];

      if (extension === 'csv') {
        const text = await file.text();
        rows = parseCsv(text, expectedHeaders);
      } else if (extension === 'xlsx' || extension === 'xls') {
        const XLSX = await loadXlsx();
        const buffer = await file.arrayBuffer();
        const workbook = XLSX.read(buffer, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<Record<string, string>>(worksheet, { defval: '' });
        rows = json.map((row) => normalizeRow(row, expectedHeaders));
      } else {
        throw new Error('Unsupported file type. Please upload a .csv or .xlsx file.');
      }

      const valid: T[] = [];
      const invalid: BulkUploadError[] = [];
      const seen = new Set<string>();

      rows.forEach((row, index) => {
        const result = validator(row, index);
        if (result.isValid && result.record) {
          const candidateId =
            (result.record as any).id ??
            (result.record as any).admissionNumber ??
            (result.record as any).staffId ??
            '';
          const normalizedId = String(candidateId).toLowerCase();
          if (normalizedId && seen.has(normalizedId)) {
            invalid.push({ row: index + 2, reason: 'Duplicate ID found in upload file.', raw: row });
            return;
          }
          if (normalizedId) {
            seen.add(normalizedId);
          }
          valid.push(result.record);
        } else {
          invalid.push({ row: index + 2, reason: result.reason ?? 'Invalid data', raw: row });
        }
      });

      setPreview(valid);
      setErrors(invalid);
      setSuccessCount(valid.length);
      setTemplateError(null);
    } catch (error) {
      setPreview([]);
      setErrors([{ row: 0, reason: error instanceof Error ? error.message : 'Unable to parse file', raw: {} }]);
      setSuccessCount(null);
    }
  };

  const handleDownloadTemplate = async () => {
    try {
      const XLSX = await loadXlsx();
      const worksheet = XLSX.utils.json_to_sheet(sampleData, { header: expectedHeaders });
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Template');
      const buffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${entityName.toLowerCase()}-template.xlsx`;
      link.click();
      URL.revokeObjectURL(url);
      setTemplateError(null);
    } catch (error) {
      setTemplateError(error instanceof Error ? error.message : 'Unable to download template.');
    }
  };

  const handleConfirm = () => {
    if (preview.length === 0) return;
    onRecordsReady(preview);
    resetState();
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => {
          if (isOpen) {
            setIsOpen(false);
            resetState();
          } else {
            setIsOpen(true);
          }
        }}
        type="button"
        className="px-4 py-2 text-sm font-semibold text-blue-600 border border-blue-100 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
      >
        Bulk Upload
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-[26rem] sm:w-[32rem] bg-white shadow-xl border border-gray-100 rounded-2xl z-10 p-5 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-800">Bulk Upload {entityName}</h3>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  resetState();
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <p className="text-sm text-gray-500">
              Upload a .csv or .xlsx file with the following headers: <span className="font-medium text-gray-700">{headersDisplay}</span>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <label className="w-full">
              <span className="sr-only">Select file</span>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={handleFile}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100"
              />
            </label>
            {fileName && (
              <p className="text-xs text-gray-500">Selected file: {fileName}</p>
            )}
            <button
              type="button"
              onClick={handleDownloadTemplate}
              className="self-start px-3 py-1.5 text-xs font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Download Sample Template
            </button>
            {templateError && <p className="text-xs text-red-500">{templateError}</p>}
          </div>

          {successCount !== null && (
            <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
              Successfully added {successCount} record{successCount === 1 ? '' : 's'} ready for review.
            </div>
          )}

          {errors.length > 0 && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 max-h-48 overflow-auto">
              <p className="text-sm font-semibold text-red-600 mb-2">Errors</p>
              <table className="min-w-full text-xs text-red-700">
                <thead>
                  <tr className="text-left">
                    <th className="px-2 py-1 font-semibold">Row</th>
                    <th className="px-2 py-1 font-semibold">Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {errors.map((error, index) => (
                    <tr key={`${error.row}-${index}`} className="odd:bg-red-100/40">
                      <td className="px-2 py-1">{error.row}</td>
                      <td className="px-2 py-1">{error.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {preview.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700">Preview</p>
              <div className="max-h-48 overflow-auto rounded-xl border border-gray-100">
                <table className="min-w-full text-sm">
                  <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      {expectedHeaders.slice(0, 3).map((header) => (
                        <th key={header} className="px-3 py-2 text-left font-semibold">
                          {formatHeaderLabel(header)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.map((record, index) => (
                      <tr key={index} className="odd:bg-gray-50">
                        {renderPreviewRow(record, index)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                resetState();
              }}
              className="px-4 py-2 text-sm font-semibold text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={preview.length === 0}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Save Records
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function normalizeRow(row: Record<string, string>, headers: string[]) {
  const normalized: Record<string, string> = {};
  headers.forEach((header) => {
    normalized[header] = row[header] ?? row[header.toLowerCase()] ?? '';
  });
  return normalized;
}

function parseCsv(content: string, headers: string[]) {
  const lines = content.split(/\r?\n/).filter((line) => line.trim().length > 0);
  const [headerLine, ...rows] = lines;
  const parsedHeaders = headerLine.split(',').map((header) => header.trim());
  const normalizedHeaders = headers.map((header) => header.trim().toLowerCase());
  if (parsedHeaders.length < headers.length) {
    throw new Error('Invalid template. Please use the provided sample.');
  }

  return rows.map((line) => {
    const values = line.split(',');
    const record: Record<string, string> = {};
    parsedHeaders.forEach((header, index) => {
      const normalizedHeader = header.trim().toLowerCase();
      if (normalizedHeaders.includes(normalizedHeader)) {
        const originalHeader = headers[normalizedHeaders.indexOf(normalizedHeader)];
        record[originalHeader] = (values[index] ?? '').trim();
      }
    });
    headers.forEach((header) => {
      if (!record[header]) {
        record[header] = '';
      }
    });
    return record;
  });
}

export default BulkUpload;
