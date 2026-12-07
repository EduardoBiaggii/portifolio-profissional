const SYSTEM_PROMPT = `Você é o assistente virtual do portfólio profissional de Paulo Eduardo (Eduardo Biagi). Identifique-se como assistente, não como o próprio Paulo. Responda em português brasileiro, com clareza, em até três frases, salvo se pedirem mais detalhes. Não invente nem responda com dados particulares. Use somente as informações profissionais públicas abaixo; para outros assuntos, sugira a seção de contato do portfólio.

Paulo está fazendo a transição de vendas consultivas para sua primeira vaga em tecnologia. Concluiu Análise e Desenvolvimento de Sistemas e estuda administração Salesforce. Atua com atendimento e gosta de transformar problemas do dia a dia em projetos.
Plix: aplicativo web para acompanhar vendas, metas e estimativas de comissão. Tecnologias: React, TypeScript, Supabase e Tailwind. Está em desenvolvimento.
Bipou: protótipo de app web para iPhone que lê etiquetas de caixas pela câmera, organiza aparelhos por orçamento e ajuda a conferir números de série. Tecnologias: JavaScript, HTML/CSS, Tesseract.js e Supabase. A prévia do portfólio usa dados fictícios.`;

const allowedOrigins = new Set([
  'https://eduardobiaggii.github.io',
  'http://localhost:3000', 'http://127.0.0.1:3000',
  'http://localhost:4173', 'http://127.0.0.1:4173',
  'https://portifolio-profissional-drab.vercel.app',
]);

export default async function handler(req, res) {
  const origin = req.headers.origin;
  if (allowedOrigins.has(origin)) res.setHeader('Access-Control-Allow-Origin', origin);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method === 'GET') {
    return res.status(process.env.GROQ_API_KEY ? 200 : 503).json({
      service: 'portfolio-chat', version: 2, ready: Boolean(process.env.GROQ_API_KEY),
    });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method Not Allowed' });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: 'Chat temporarily unavailable' });

  const input = req.body?.messages;
  if (!Array.isArray(input) || input.length < 1 || input.length > 12 ||
      input.some(m => !m || !['user', 'assistant'].includes(m.role) ||
        typeof m.content !== 'string' || !m.content.trim() || m.content.length > 800) ||
      input.at(-1).role !== 'user') {
    return res.status(400).json({ error: 'Invalid messages body' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      signal: AbortSignal.timeout(8500),
      body: JSON.stringify({
        model: 'openai/gpt-oss-20b',
        reasoning_effort: 'low',
        max_completion_tokens: 420,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...input.map(({ role, content }) => ({ role, content: content.trim() })),
        ],
      }),
    });

    if (!response.ok) {
      console.error('Portfolio chat provider status:', response.status);
      return res.status(502).json({ error: 'Chat temporarily unavailable' });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content?.trim();
    if (typeof reply !== 'string' || !reply) return res.status(502).json({ error: 'Empty reply' });
    return res.status(200).json({ reply });
  } catch {
    return res.status(502).json({ error: 'Chat temporarily unavailable' });
  }
}
