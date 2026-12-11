import { FormEvent, useState } from 'react';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChatResult, TableRow } from './types';

const examples = [
  'Show monthly onboarding applications by customer segment',
  'Which branches have the highest rejection rate?',
  'Compare retail and SME onboarding volumes',
  'Show the top five customers by transaction value'
];

type Message = { role:'user'|'assistant'; text:string; result?:ChatResult };

function toCsv(columns: Array<{key:string;label:string}>, rows: TableRow[]) {
  const escape = (value: unknown) => `"${String(value ?? '').replace(/"/g,'""')}"`;
  return [columns.map(c=>escape(c.label)).join(','), ...rows.map(row=>columns.map(c=>escape(row[c.key])).join(','))].join('\n');
}

async function copyText(text:string, setFeedback:(value:string)=>void) {
  try {
    await navigator.clipboard.writeText(text);
    setFeedback('Copied');
  } catch {
    setFeedback('Copy unavailable');
  }
  window.setTimeout(() => setFeedback(''), 1800);
}

export default function App() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  async function send(value = question) {
    const trimmed = value.trim();
    if (!trimmed || loading) return;
    setQuestion('');
    setError('');
    setLoading(true);
    setMessages(current => [...current,{role:'user',text:trimmed}]);
    try {
      const response = await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:trimmed})});
      const body = await response.json();
      if (!response.ok || !body.success) throw new Error(body.error?.message || 'Could not complete the request.');
      setMessages(current => [...current,{role:'assistant',text:body.data.answer,result:body.data}]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Could not reach the analytics service.');
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void send();
  }

  return (
    <main className="app-shell">
      <header>
        <div className="brand-mark">DA</div>
        <div><h1>Conversational Data Analyst</h1><p>Synthetic banking analytics workspace</p></div>
        <span className="status"><i /> API ready</span>
      </header>
      <section className="workspace">
        <aside>
          <h2>Suggested questions</h2>
          {examples.map(example => (
            <button key={example} className="suggestion" onClick={() => void send(example)} disabled={loading}>
              {example}
            </button>
          ))}
        </aside>
        <div className="conversation">
          {messages.length === 0 && (
            <div className="empty">
              <div className="empty-icon">⌁</div>
              <h2>Ask your banking data a question</h2>
              <p>Explore onboarding, branch performance and customer transactions.</p>
            </div>
          )}
          {messages.map((message,index) => (
            <article key={index} className={`message ${message.role}`}>
              <div className="bubble">
                {message.role === 'user' ? <strong>{message.text}</strong> : (
                  <>
                    <p className="answer">{message.text}</p>
                    {message.result && message.result.kpis.length > 0 && (
                      <div className="kpis">
                        {message.result.kpis.map(kpi => <div className="kpi" key={kpi.label}><span>{kpi.label}</span><strong>{kpi.value}</strong></div>)}
                      </div>
                    )}
                    {message.result?.visualization && (
                      <div className="chart-block">
                        <h3>{message.result.visualization.title}</h3>
                        <ResponsiveContainer width="100%" height={260}>
                          {message.result.visualization.type === 'line' ? (
                            <LineChart data={message.result.visualization.data}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey={message.result.visualization.xKey} />
                              <YAxis />
                              <Tooltip /><Legend />
                              {message.result.visualization.series.map(series => <Line key={series.dataKey} type="monotone" dataKey={series.dataKey} name={series.label} stroke="#2d6cdf" />)}
                            </LineChart>
                          ) : (
                            <BarChart data={message.result.visualization.data}>
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey={message.result.visualization.xKey} />
                              <YAxis /><Tooltip /><Legend />
                              {message.result.visualization.series.map(series => <Bar key={series.dataKey} dataKey={series.dataKey} name={series.label} fill="#2d6cdf" radius={[4,4,0,0]} />)}
                            </BarChart>
                          )}
                        </ResponsiveContainer>
                      </div>
                    )}
                    {message.result?.table && (
                      <div className="table-block">
                        <table>
                          <thead><tr>{message.result.table.columns.map(column => <th key={column.key}>{column.label}</th>)}</tr></thead>
                          <tbody>{message.result.table.rows.map((row,rowIndex) => (
                            <tr key={rowIndex}>{message.result!.table!.columns.map(column => <td key={column.key}>{String(row[column.key] ?? '')}</td>)}</tr>
                          ))}</tbody>
                        </table>
                      </div>
                    )}
                    {message.result && (
                      <div className="copy-actions">
                        <button onClick={() => void copyText(message.result!.answer,setFeedback)}>Copy answer</button>
                        {message.result.table && (
                          <button onClick={() => void copyText(toCsv(message.result!.table!.columns,message.result!.table!.rows),setFeedback)}>Copy table CSV</button>
                        )}
                        {message.result.visualization && (
                          <button onClick={() => void copyText(`${message.result!.visualization!.title}\n${JSON.stringify(message.result!.visualization!.data,null,2)}`,setFeedback)}>Copy chart data</button>
                        )}
                        {feedback && <span className="feedback">{feedback}</span>}
                      </div>
                    )}
                  </>
                )}
              </div>
            </article>
          ))}
          {loading && <div className="message assistant"><div className="bubble loading"><i /><i /><i /> Analysing your question...</div></div>}
          {error && <div className="api-error">{error}</div>}
        </div>
      </section>
      <form className="composer" onSubmit={submit}>
        <textarea
          value={question}
          onChange={event => setQuestion(event.target.value)}
          onKeyDown={event => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void send(); } }}
          placeholder="Ask a question about onboarding, branches or transactions..."
          aria-label="Analytics question"
        />
        <button type="submit" disabled={!question.trim() || loading}>Send</button>
      </form>
    </main>
  );
}
