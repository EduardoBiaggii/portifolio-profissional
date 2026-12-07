import { useRef, useState } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  local?: boolean;
}

const HOSTED_CHAT = 'https://portifolio-profissional-drab.vercel.app/api/chat';

function endpoint() {
  const host = window.location.hostname;
  return host.endsWith('.github.io') || host === 'localhost' || host === '127.0.0.1'
    ? HOSTED_CHAT
    : '/api/chat';
}

function offlineAnswer(text: string) {
  const q = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const plix = 'O Plix é um app web para acompanhar vendas, metas e estimativas de comissão.';
  const bipou = 'O Bipou é um protótipo que usa a câmera do iPhone para ler etiquetas de caixas e organizar aparelhos por orçamento.';
  if (/\b(projetos?|portfolio)\b/.test(q) || (/\bplix\b/.test(q) && /\bbipou\b/.test(q))) return `${plix} ${bipou} Veja as prévias na seção Projetos.`;
  if (/\bplix\b/.test(q)) return `${plix} Foi feito com React, TypeScript, Supabase e Tailwind. Veja a prévia na seção Projetos.`;
  if (/\bbipou\b/.test(q)) return `${bipou} A prévia na seção Projetos usa dados fictícios.`;
  if (/\b(formacao|estud\w*|faculdade|ads|salesforce|gradu\w*)\b/.test(q)) return 'Paulo concluiu Análise e Desenvolvimento de Sistemas e está estudando administração Salesforce.';
  if (/\b(contat\w*|whatsapp|linkedin|email|telefone|falar)\b/.test(q)) return 'Você encontra os canais públicos do Paulo na seção Contato deste portfólio.';
  if (/\b(paulo|eduardo|biagi|carreira|trajetoria|trabalh\w*|vaga\w*|experiencia)\b/.test(q)) return 'Paulo tem experiência em vendas consultivas e atendimento e está em transição para a primeira oportunidade em TI.';
  return 'Posso responder sobre o Plix, o Bipou, a formação, a carreira ou os canais de contato do Paulo. Qual tema você quer conhecer?';
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Oi! Sou o assistente do portfólio do Paulo. Pode perguntar sobre os projetos ou a trajetória profissional dele.',
      local: true,
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const retryAt = useRef(0);

  const sendMessage = async (text: string) => {
    const content = text.trim().slice(0, 800);
    if (!content || isLoading) return;
    const updated: Message[] = [...messages, { role: 'user', content }];
    setMessages(updated);
    setIsLoading(true);

    try {
      if (Date.now() < retryAt.current) throw Error('Chat unavailable');
      const apiUrl = endpoint();
      const health = await fetch(apiUrl, { signal: AbortSignal.timeout(3000) });
      if (!health.ok) throw Error('Chat unavailable');
      const info = await health.json();
      if (info.service !== 'portfolio-chat' || info.version !== 2 || info.ready !== true) {
        throw Error('Chat unavailable');
      }
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(10000),
        body: JSON.stringify({
          messages: updated.filter(m => !m.local).slice(-12)
            .map(({ role, content }) => ({ role, content: content.slice(0, 800) })),
        }),
      });

      if (!response.ok) throw Error('Chat unavailable');
      const { reply } = await response.json();
      if (typeof reply !== 'string' || !reply.trim()) throw Error('Chat unavailable');
      setMessages(prev => [...prev, { role: 'assistant', content: reply.trim() }]);
    } catch {
      if (Date.now() >= retryAt.current) retryAt.current = Date.now() + 60_000;
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: `Resposta do guia do portfólio (IA indisponível): ${offlineAnswer(content)}`, local: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, isLoading, sendMessage };
}
