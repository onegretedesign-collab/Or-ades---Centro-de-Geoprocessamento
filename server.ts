import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory newsletter subscribers storage
  const subscribers = new Set<string>();

  // API Route for Newsletter Subscription
  app.post("/api/newsletter", (req: express.Request, res: express.Response) => {
    try {
      const { email } = req.body;
      if (!email || typeof email !== "string" || !email.includes("@") || !email.includes(".")) {
        res.status(400).json({ error: "E-mail inválido. Por favor, forneça um endereço de e-mail válido." });
        return;
      }

      const normalizedEmail = email.trim().toLowerCase();
      
      const isAlreadySubscribed = subscribers.has(normalizedEmail);
      subscribers.add(normalizedEmail);

      console.log(`[Newsletter] Novo cadastro realizado: ${normalizedEmail} (Total: ${subscribers.size})`);

      res.json({
        success: true,
        message: isAlreadySubscribed 
          ? "Este e-mail já está inscrito em nosso informativo. Atualizamos suas preferências!"
          : "Inscrição realizada com sucesso! Você receberá nosso informativo ambiental.",
        email: normalizedEmail,
        isNew: !isAlreadySubscribed,
      });
    } catch (err: any) {
      console.error("Erro ao processar inscrição na newsletter:", err);
      res.status(500).json({ error: "Erro interno ao registrar inscrição. Tente novamente." });
    }
  });

  // API Route for Gemini Chat about Oréades
  app.post("/api/chat", async (req: express.Request, res: express.Response) => {
    try {
      const { message } = req.body;
      if (!message) {
        res.status(400).json({ error: "Mensagem é obrigatória" });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: "Chave de API do Gemini não configurada no servidor." });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `Você é o assistente virtual inteligente da Oréades - Centro de Geoprocessamento.
Você ajuda os visitantes do site a entender a missão, a história, as atividades, as publicações e os projetos da Oréades.
Responda de forma amigável, profissional, concisa, cortês, entusiasmada e engajada em português do Brasil.

DIRECTRIZES DE FORMATAÇÃO DAS RESPOSTAS:
- Utilize formatação Markdown limpa, organizada e agradável de ler.
- Use **negrito** estrategicamente para destacar projetos, conceitos-chave e métricas importantes.
- Organize listas de tópicos com marcadores simples de Markdown (- item).
- Crie seções e subtítulos claros (### Título) para organizar o assunto quando a resposta for mais detalhada.
- Garanta espaçamento duplo entre parágrafos para que a leitura seja fluida e visualmente atraente.

INFORMAÇÕES SOBRE A ORÉADES:
- Fundada em 2001, em Mineiros, Goiás. É uma Organização da Sociedade Civil (OSC) sem fins lucrativos.
- Missão: Conservar o bioma Cerrado e outros biomas brasileiros por meio do geoprocessamento, planejamento territorial, restauração florestal e educação ambiental, promovendo o desenvolvimento sustentável.
- Visão: Ser referência nacional em geotecnologias aplicadas à conservação ambiental e desenvolvimento regional integrado.
- Valores: Ética, rigor científico, transparência, inovação tecnológica, cooperação e respeito socioambiental.
- Atividades principais:
  1. Geoprocessamento e Sensoriamento Remoto: Mapeamento de uso do solo, análise temporal de vegetação, delimitação de áreas protegidas.
  2. Conservação e Restauração Ecológica: Projetos de reflorestamento, corredores ecológicos, plantio de mudas nativas, coleta de sementes (Semeando o Cerrado).
  3. Planejamento Territorial e Ambiental: Zoneamentos, Planos de Manejo, Planos Diretores, apoio ao CAR (Cadastro Ambiental Rural).
  4. Educação Ambiental: Oficinas comunitárias, projetos escolares, engajamento de produtores rurais.
- Projetos Emblemáticos:
  - Corredor Ecológico Emas-Taquari: Conectando fragmentos florestais importantes no entorno do Parque Nacional das Emas para viabilizar o fluxo gênico da fauna e flora.
  - Semeando o Cerrado: Coleta de sementes e produção de mudas para reflorestamento e recomposição de APPs (Áreas de Preservação Permanente) e Reservas Legais.
  - Jacuba Vivo: Proteção da bacia do córrego Jacuba, principal fonte de captação de água de Mineiros-GO, com diagnóstico de nascentes e reflorestamento.
  - Mapeamento Participativo: Empoderando comunidades locais através do mapeamento de suas terras e recursos.

Mantenha as respostas focadas nessas informações. Se perguntarem algo fora desse escopo, responda com cortesia, mas puxe o assunto de volta para a preservação do Cerrado e o trabalho da Oréades! Responda usando formatação Markdown amigável e legível.`;

      let replyText = "";
      const primaryModel = "gemini-3.6-flash";
      const fallbackModel = "gemini-flash-latest";

      try {
        const chat = ai.chats.create({
          model: primaryModel,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          },
        });

        const response = await chat.sendMessage({ message: message });
        replyText = response.text || "";
      } catch (firstErr: any) {
        console.warn(`Primary model (${primaryModel}) failed, attempting fallback model (${fallbackModel}):`, firstErr?.message || firstErr);
        const chatFallback = ai.chats.create({
          model: fallbackModel,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          },
        });

        const response = await chatFallback.sendMessage({ message: message });
        replyText = response.text || "";
      }

      res.json({ reply: replyText });
    } catch (error: any) {
      console.error("Erro no chat do Gemini:", error);
      res.status(500).json({ 
        error: "O serviço de IA está temporariamente ocupado devido a alta demanda. Por favor, tente novamente em alguns instantes." 
      });
    }
  });

  // Serve Vite in dev, static files in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
