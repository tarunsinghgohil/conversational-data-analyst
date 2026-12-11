import { AnalyticsIntent, ChatResponse, TableRow } from '../../types.js';

type ChatData = ChatResponse['data'];

export function formatSupportedResult(
  question: string,
  intent: AnalyticsIntent,
  rows: TableRow[],
  dataset: string[]
): ChatData {
  if (!rows.length) {
    return {
      question, intent, dataset,
      answer: 'No matching records were found for this question.',
      visualization: null, table: null, kpis: [], status: 'NO_DATA'
    };
  }

  if (intent === 'MONTHLY_ONBOARDING_BY_SEGMENT') {
    const total = rows.reduce((sum, r) => sum + Number(r.retail || 0) + Number(r.sme || 0) + Number(r.corporate || 0), 0);
    return {
      question, intent, dataset,
      answer: `Monthly onboarding applications are grouped by customer segment across ${rows.length} months.`,
      visualization: {
        type: 'line', title: 'Monthly onboarding applications by segment', xKey: 'month',
        series: [{ dataKey:'retail',label:'Retail' },{ dataKey:'sme',label:'SME' },{ dataKey:'corporate',label:'Corporate' }],
        data: rows
      },
      table: {
        columns: [{key:'month',label:'Month'},{key:'retail',label:'Retail'},{key:'sme',label:'SME'},{key:'corporate',label:'Corporate'}],
        rows
      },
      kpis: [{ label:'Total applications', value:total, format:'number' }],
      status:'OK'
    };
  }
  if (intent === 'BRANCH_REJECTION_RATE') {
    const top = rows[0];
    return {
      question, intent, dataset,
      answer: `${String(top.branch)} has the highest rejection rate at ${Number(top.rejectionRate).toFixed(2)}%.`,
      visualization: {
        type:'bar', title:'Branch rejection rate', xKey:'branch',
        series:[{dataKey:'rejectionRate',label:'Rejection rate (%)'}], data:rows
      },
      table: {
        columns:[{key:'branch',label:'Branch'},{key:'totalApplications',label:'Applications'},{key:'rejectedApplications',label:'Rejected'},{key:'rejectionRate',label:'Rejection rate (%)'}],
        rows
      },
      kpis:[{label:'Highest rejection rate',value:`${Number(top.rejectionRate).toFixed(2)}%`,format:'percentage'}],
      status:'OK'
    };
  }
  if (intent === 'RETAIL_VS_SME_VOLUME') {
    const map = new Map(rows.map(r => [String(r.segment), Number(r.applications)]));
    const normalized = [
      { segment:'RETAIL', applications:map.get('RETAIL') ?? 0 },
      { segment:'SME', applications:map.get('SME') ?? 0 }
    ];
    return {
      question, intent, dataset,
      answer:'Retail and SME onboarding application volumes are shown as separate counts.',
      visualization:{type:'bar',title:'Retail vs SME onboarding volumes',xKey:'segment',series:[{dataKey:'applications',label:'Applications'}],data:normalized},
      table:{columns:[{key:'segment',label:'Segment'},{key:'applications',label:'Applications'}],rows:normalized},
      kpis:[
        {label:'Retail applications',value:normalized[0].applications,format:'number'},
        {label:'SME applications',value:normalized[1].applications,format:'number'}
      ],
      status:'OK'
    };
  }
  const top = rows[0];
  return {
    question, intent, dataset,
    answer:`${String(top.customer)} has the highest successful transaction value at ${Number(top.transactionValue).toLocaleString('en-US',{maximumFractionDigits:2})}.`,
    visualization:{type:'bar',title:'Top five customers by successful transaction value',xKey:'customer',series:[{dataKey:'transactionValue',label:'Transaction value'}],data:rows},
    table:{columns:[{key:'customer',label:'Customer'},{key:'transactionValue',label:'Successful transaction value'}],rows},
    kpis:[{label:'Highest transaction value',value:Number(top.transactionValue),format:'currency'}],
    status:'OK'
  };
}
