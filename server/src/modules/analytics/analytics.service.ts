import { Database } from 'sql.js';
import { ChatResponse } from '../../types.js';
import { interpretQuestion } from './questionInterpreter.js';
import { queryRegistry } from './queryRegistry.js';
import { formatSupportedResult } from './resultFormatter.js';

const datasets: Record<string,string[]> = {
  MONTHLY_ONBOARDING_BY_SEGMENT:['onboarding_applications','customers'],
  BRANCH_REJECTION_RATE:['onboarding_applications','customers','branches'],
  RETAIL_VS_SME_VOLUME:['onboarding_applications','customers'],
  TOP_CUSTOMERS_BY_TRANSACTION_VALUE:['transactions','customers']
};

export function processQuestion(db: Database, question: string): ChatResponse {
  const interpretation = interpretQuestion(question);
  if (!interpretation.supported) {
    return {
      success:true,
      data:{
        question,
        intent:null,
        dataset:[],
        answer:"I can't answer that question from the available banking datasets yet. Try onboarding by segment, branch rejection rate, Retail vs SME, or top customers by transaction value.",
        visualization:null,
        table:null,
        kpis:[],
        status:'UNSUPPORTED_QUESTION'
      }
    };
  }
  const rows = queryRegistry[interpretation.intent](db);
  return {
    success:true,
    data:formatSupportedResult(question, interpretation.intent, rows, datasets[interpretation.intent])
  };
}
