import React from 'react';
import Chat from './components/Chat';

export default function App(){
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">CodeMate AI</h1>
        <Chat />
      </div>
    </div>
  );
}
