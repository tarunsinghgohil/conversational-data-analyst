export type AnalyticsIntent =
  | 'MONTHLY_ONBOARDING_BY_SEGMENT'
  | 'BRANCH_REJECTION_RATE'
  | 'RETAIL_VS_SME_VOLUME'
  | 'TOP_CUSTOMERS_BY_TRANSACTION_VALUE';

export type TableRow = Record<string, string | number | null>;

export interface ChatResponse {
  success: true;
  data: {
    question: string;
    intent: AnalyticsIntent | null;
    dataset: string[];
    answer: string;
    visualization: null | {
      type: 'bar' | 'line';
      title: string;
      xKey: string;
      series: Array<{ dataKey: string; label: string }>;
      data: TableRow[];
    };
    table: null | {
      columns: Array<{ key: string; label: string }>;
      rows: TableRow[];
    };
    kpis: Array<{ label: string; value: string | number; format?: 'number' | 'currency' | 'percentage' }>;
    status?: 'OK' | 'UNSUPPORTED_QUESTION' | 'NO_DATA';
  };
}
