import React, { useState } from 'react';
import api from '../services/api';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { materialLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function Chat(){
  const [prompt, setPrompt] = useState('Write a function to reverse a string in JavaScript.');
  const [language, setLanguage] = useState('javascript');
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/chat', { prompt, language });
      if (res.data?.ok) {
        setHistory(h => [...h, { role: 'user', text: prompt }, { role: 'assistant', text: res.data.text }]);
      } else {
        setHistory(h => [...h, { role: 'assistant', text: 'Error: ' + (res.data.error || 'Unknown') }]);
      }
    } catch (e) {
      setHistory(h => [...h, { role: 'assistant', text: 'Server error: ' + e.message }]);
    } finally {
      setLoading(false);
      setPrompt('');
    }
  };

  return (
    <div className="bg-white rounded shadow p-4">
      <div className="mb-3 flex gap-2">
        <select value={language} onChange={e=>setLanguage(e.target.value)} className="border p-2 rounded">
          <option value="javascript">JavaScript</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
          <option value="go">Go</option>
        </select>
        <input value={prompt} onChange={e=>setPrompt(e.target.value)} placeholder="Ask CodeMate..." className="flex-1 border p-2 rounded" />
        <button onClick={send} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Thinking...' : 'Send'}</button>
      </div>

      <div className="space-y-4">
        {history.map((m, i) => (
          <div key={i} className={m.role==='user' ? 'text-right' : 'text-left'}>
            {m.role === 'assistant' ? (
              <div className="bg-slate-50 p-3 rounded">
                <SyntaxHighlighter language={language} style={materialLight}>{m.text}</SyntaxHighlighter>
              </div>
            ) : (
              <div className="text-sm text-gray-700">{m.text}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
