const { onRequest } = require("firebase-functions/https");
const { setGlobalOptions } = require("firebase-functions");

setGlobalOptions({ maxInstances: 10 });

const SYSTEM_PROMPT = `Você é o assistente virtual do portfólio profissional de Paulo Eduardo (Eduardo Biagi). Identifique-se como assistente, não como o próprio Paulo. Responda em português brasileiro, com clareza, em até três frases, salvo se pedirem mais detalhes. Não invente nem responda com dados particulares. Use somente as informações profissionais públicas abaixo; para outros assuntos, sugira a seção de contato do portfólio.

Paulo está fazendo a transição de vendas consultivas para sua primeira vaga em tecnologia. Concluiu Análise e Desenvolvimento de Sistemas e estuda administração Salesforce. Atua com atendimento e gosta de transformar problemas do dia a dia em projetos.
Plix: aplicativo web para acompanhar vendas, metas e estimativas de comissão. Tecnologias: React, TypeScript, Supabase e Tailwind. Está em desenvolvimento.
Bipou: protótipo de app web para iPhone que lê etiquetas de caixas pela câmera, organiza aparelhos por orçamento e ajuda a conferir números de série. Tecnologias: JavaScript, HTML/CSS, Tesseract.js e Supabase. A prévia do portfólio usa dados fictícios.`;

exports.chat = onRequest(
  {
    cors: true,
    invoker: 'public',
    secrets: ['GROQ_API_KEY'],
  },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).send('Method Not Allowed');
      return;
    }

    const { messages } = req.body;

    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-20b',
          reasoning_effort: 'low',
          max_completion_tokens: 420,
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.map(m => ({
              role: m.role === 'assistant' ? 'assistant' : 'user',
              content: m.content,
            })),
          ],
        }),
      });

      const data = await response.json();
      const reply = data.choices?.[0]?.message?.content ?? 'Não consegui responder agora. Tente novamente.';

      res.json({ reply });
    } catch (err) {
      console.error('Erro:', err.message);
      res.status(500).json({ error: 'Erro ao conectar com a API' });
    }
  }
);