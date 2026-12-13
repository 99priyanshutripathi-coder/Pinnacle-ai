
'use client';

import { useState } from 'react';
import { Bot, X, Send, Sparkles } from 'lucide-react';

const answers: [RegExp, string][] = [
  [/service|what do you do|offer/i, 'PINNACLE AI brings together AI & automation, web development, digital growth, performance marketing, creative production and talent solutions. Which area would you like to explore?'],
  [/price|cost|budget/i, 'Project pricing depends on scope, complexity and timeline. Share your requirements through the Contact page and our team can prepare a tailored proposal.'],
  [/website|develop|app|software/i, 'Our technology team works on business websites, web applications, SaaS products, e-commerce and API integrations. You can start with a project enquiry.'],
  [/ai|automation|agent/i, 'We help businesses explore AI assistants, workflow automation, CRM automation and connected business processes—with human approval for sensitive actions.'],
  [/marketing|seo|ads|social/i, 'We support SEO, social media, content strategy, Google Ads and Meta Ads. Campaign outcomes depend on the offer, audience, budget and market; we do not guarantee results.'],
  [/contact|human|call|talk/i, 'You can reach the team through the Contact page. Tell us what you are trying to achieve and which service interests you.']
];

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{from:'bot'|'user';text:string}[]>([
    {from:'bot',text:'Hi! I’m the PINNACLE AI guide. Ask me about our services, projects or how to get started.'}
  ]);

  function send() {
    const q = input.trim();
    if (!q) return;
    const match = answers.find(([re]) => re.test(q));
    const answer = match?.[1] ?? 'I can help with services, pricing enquiries, AI automation, web development and marketing. For a specific project, please use our Contact page so the team can follow up.';
    setMessages(m => [...m, {from:'user',text:q}, {from:'bot',text:answer}]);
    setInput('');
  }

  return (
    <div className="ai-assistant">
      <button className="ai-launch" onClick={() => setOpen(!open)} aria-label={open ? 'Close AI assistant' : 'Open AI assistant'}>
        {open ? <X size={21}/> : <Bot size={22}/>}
        <span>{open ? 'Close' : 'Ask PINNACLE AI'}</span>
      </button>

      {open && (
        <section className="ai-window">
          <header>
            <span className="ai-avatar"><Sparkles size={17}/></span>
            <div><b>PINNACLE AI Guide</b><small>Website assistant · instant answers</small></div>
            <button onClick={() => setOpen(false)} aria-label="Close"><X size={17}/></button>
          </header>

          <div className="ai-messages">
            {messages.map((m,i) => (
              <div key={i} className={`ai-message ${m.from}`}>{m.text}</div>
            ))}
          </div>

          <form onSubmit={e => {e.preventDefault();send();}}>
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about our services..."/>
            <button aria-label="Send message"><Send size={17}/></button>
          </form>

          <p className="ai-disclaimer">Automated guidance only. No project data or account access.</p>
        </section>
      )}
    </div>
  );
}
