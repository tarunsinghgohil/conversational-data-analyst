export type TableRow = Record<string, string | number | null>;
export interface ChatResult {
  question: string;
  intent: string | null;
  dataset: string[];
  answer: string;
  visualization: null | {
    type: 'bar' | 'line';
    title: string;
    xKey: string;
    series: Array<{ dataKey: string; label: string }>;
    data: TableRow[];
  };
  table: null | { columns: Array<{key:string,label:string}>; rows: TableRow[] };
  kpis: Array<{label:string;value:string|number;format?:'number'|'currency'|'percentage'}>;
  status?: 'OK'|'UNSUPPORTED_QUESTION'|'NO_DATA';
}
