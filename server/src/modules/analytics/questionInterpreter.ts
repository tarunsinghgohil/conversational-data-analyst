import { AnalyticsIntent } from '../../types.js';

export type Interpretation =
  | { supported: true; intent: AnalyticsIntent }
  | { supported: false; reason: 'NO_MATCH' };

export function interpretQuestion(question: string): Interpretation {
  const text = question.toLowerCase().trim().replace(/\s+/g, ' ');
  if ((text.includes('monthly') || text.includes('month') || text.includes('per month'))
    && (text.includes('onboarding') || text.includes('application'))
    && (text.includes('segment') || text.includes('retail') || text.includes('customer'))) {
    return { supported: true, intent: 'MONTHLY_ONBOARDING_BY_SEGMENT' };
  }
  if ((text.includes('branch') || text.includes('branches'))
    && (text.includes('reject') || text.includes('rejection'))) {
    return { supported: true, intent: 'BRANCH_REJECTION_RATE' };
  }
  if ((text.includes('retail') && text.includes('sme'))
    || (text.includes('sme') && text.includes('compare'))
    || (text.includes('retail') && text.includes('volume'))) {
    return { supported: true, intent: 'RETAIL_VS_SME_VOLUME' };
  }
  if ((text.includes('top') || text.includes('highest') || text.includes('largest'))
    && (text.includes('customer') || text.includes('customers'))
    && (text.includes('transaction') || text.includes('value') || text.includes('total'))) {
    return { supported: true, intent: 'TOP_CUSTOMERS_BY_TRANSACTION_VALUE' };
  }
  return { supported: false, reason: 'NO_MATCH' };
}
