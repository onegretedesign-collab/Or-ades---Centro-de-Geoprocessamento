import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, HelpCircle, Loader2, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Markdown from "react-markdown";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
}

interface AIChatProps {
  isEnglish: boolean;
}

export default function AIChat({ isEnglish }: AIChatProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: isEnglish
        ? "Hello! I am the Oréades AI Assistant. Ask me anything about our NGO's history, projects (such as 'Semeando o Cerrado' or 'Jacuba Vivo'), geoprocessing tools, or how you can contribute to Cerrado conservation!"
        : "Olá! Sou o assistente de Inteligência Artificial da Oréades. Pergunte-me qualquer coisa sobre a história da ONG, nossos projetos (como 'Semeando o Cerrado' ou 'Jacuba Vivo'), ferramentas de geoprocessamento ou como você pode apoiar a conservação do Cerrado!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const suggestions = isEnglish
    ? [
        "What does Oréades stand for?",
        "Tell me about 'Semeando o Cerrado' project.",
        "How is GIS geoprocessing used for conservation?",
        "How can I donate or participate?",
      ]
    : [
        "O que significa Oréades?",
        "Me fale sobre o projeto 'Semeando o Cerrado'.",
        "Como vocês usam o geoprocessamento na prática?",
        "Como posso apoiar ou fazer uma doação?",
      ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorMsg(null);
    const userMsgId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      sender: "user",
      text: textToSend
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || (isEnglish ? "Error communicating with server" : "Erro ao se comunicar com o servidor"));
      }

      const data = await response.json();
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.reply
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || (isEnglish ? "An unexpected error occurred." : "Ocorreu um erro inesperado."));
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  const clearChat = () => {
    setMessages([
      {
        id: "welcome",
        sender: "bot",
        text: isEnglish
          ? "Hello! I am the Oréades AI Assistant. Ask me anything about our NGO's history, projects, geoprocessing tools, or how you can contribute to Cerrado conservation!"
          : "Olá! Sou o assistente de Inteligência Artificial da Oréades. Pergunte-me qualquer coisa sobre a história da ONG, nossos projetos, ferramentas de geoprocessamento ou como você pode apoiar a conservação do Cerrado!"
      }
    ]);
    setErrorMsg(null);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border border-emerald-100 rounded-3xl overflow-hidden shadow-sm flex flex-col h-[520px] sm:h-[650px]">
      
      {/* Header bar */}
      <div className="bg-emerald-50/50 px-4 py-3 sm:px-6 sm:py-4 border-b border-emerald-100/60 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-emerald-50 p-2 rounded-xl border border-emerald-100/50">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-theme-forest" />
          </div>
          <div>
            <h3 className="font-bold font-serif text-theme-dark text-sm sm:text-base leading-tight">
              {isEnglish ? "Oréades AI Assistant" : "Assistente Virtual Oréades"}
            </h3>
            <span className="text-[10px] font-mono text-theme-forest block mt-0.5">
              Powered by Gemini 3.6 Flash
            </span>
          </div>
        </div>
        <button
          onClick={clearChat}
          className="text-zinc-500 hover:text-theme-dark p-2 rounded-xl hover:bg-zinc-50 transition-all text-xs flex items-center space-x-1 border border-emerald-100 bg-white"
          title={isEnglish ? "Reset Conversation" : "Limpar conversa"}
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isEnglish ? "Reset" : "Reiniciar"}</span>
        </button>
      </div>

      {/* Messages viewport */}
      <div className="flex-1 overflow-y-auto p-3.5 sm:p-6 space-y-4 sm:space-y-6 bg-emerald-50/5">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isBot = msg.sender === "bot";
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex items-start gap-3.5 ${isBot ? "" : "flex-row-reverse"}`}
              >
                {/* Avatar */}
                <div className={`w-8.5 h-8.5 rounded-xl border flex items-center justify-center shrink-0 shadow-sm ${
                  isBot 
                    ? "bg-emerald-50 border-emerald-100 text-theme-forest" 
                    : "bg-zinc-100 border-zinc-200 text-zinc-500"
                }`}>
                  {isBot ? <Sparkles className="w-4.5 h-4.5" /> : <User className="w-4.5 h-4.5" />}
                </div>

                {/* Bubble message */}
                <div className={`max-w-[85%] sm:max-w-[78%] px-5 py-4 rounded-2xl leading-relaxed text-sm shadow-sm border ${
                  isBot 
                    ? "bg-emerald-50/40 border-emerald-100/50 text-zinc-800 rounded-tl-none" 
                    : "bg-theme-forest border-theme-forest text-white rounded-tr-none"
                }`}>
                  <div className={`text-sm leading-relaxed ${isBot ? "text-zinc-700" : "text-white"}`}>
                    <Markdown
                      components={{
                        h1: ({ children }) => (
                          <h1 className={`text-base font-bold font-serif my-2.5 pb-1 border-b ${isBot ? "text-theme-dark border-emerald-100" : "text-white border-emerald-600/50"}`}>
                            {children}
                          </h1>
                        ),
                        h2: ({ children }) => (
                          <h2 className={`text-sm font-bold font-serif my-2 ${isBot ? "text-theme-dark" : "text-white"}`}>
                            {children}
                          </h2>
                        ),
                        h3: ({ children }) => (
                          <h3 className={`text-sm font-bold font-serif my-2 ${isBot ? "text-theme-dark" : "text-white"}`}>
                            {children}
                          </h3>
                        ),
                        p: ({ children }) => (
                          <p className="mb-2.5 last:mb-0 leading-relaxed">{children}</p>
                        ),
                        strong: ({ children }) => (
                          <strong className={`font-bold ${isBot ? "text-emerald-950 bg-emerald-100/70 px-1 py-0.5 rounded" : "text-white font-black"}`}>
                            {children}
                          </strong>
                        ),
                        ul: ({ children }) => (
                          <ul className="my-2.5 space-y-2 pl-1">{children}</ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="my-2.5 space-y-2 pl-4 list-decimal">{children}</ol>
                        ),
                        li: ({ children }) => (
                          <li className="flex items-start gap-2">
                            <span className={`font-bold select-none shrink-0 text-base leading-snug ${isBot ? "text-theme-forest" : "text-emerald-200"}`}>•</span>
                            <span className="flex-1">{children}</span>
                          </li>
                        ),
                        hr: () => (
                          <hr className={`my-3 border-t ${isBot ? "border-emerald-100" : "border-emerald-600/50"}`} />
                        ),
                      }}
                    >
                      {msg.text}
                    </Markdown>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-3.5"
          >
            <div className="w-8.5 h-8.5 rounded-xl bg-emerald-50 border border-emerald-100 text-theme-forest flex items-center justify-center shrink-0 animate-spin">
              <Loader2 className="w-4.5 h-4.5" />
            </div>
            <div className="bg-zinc-50 border border-zinc-100 text-zinc-500 px-5 py-3.5 rounded-2xl rounded-tl-none text-sm font-sans flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin text-theme-forest" />
              <span>{isEnglish ? "Formulating ecological explanation..." : "Formulando explicação geoecológica..."}</span>
            </div>
          </motion.div>
        )}

        {errorMsg && (
          <div className="bg-rose-50 border border-rose-100 text-rose-800 px-5 py-4 rounded-2xl text-sm font-sans flex flex-col space-y-2 max-w-lg mx-auto">
            <span className="font-semibold block">{isEnglish ? "Response Error" : "Erro na Resposta"}</span>
            <p className="text-xs text-rose-600">{errorMsg}</p>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested queries panel */}
      {messages.length === 1 && (
        <div className="px-6 py-4 bg-emerald-50/10 border-t border-emerald-100 flex flex-col space-y-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 font-sans flex items-center space-x-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-theme-forest" />
            <span>{isEnglish ? "Frequently Asked Questions" : "Perguntas Sugeridas"}</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {suggestions.map((s, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(s)}
                className="text-left text-xs bg-white border border-emerald-100 hover:border-theme-lime text-zinc-600 hover:text-theme-lime px-4 py-2.5 rounded-xl transition-all duration-300 font-sans font-medium hover:bg-emerald-50/20 shadow-sm"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input query form */}
      <div className="p-4 bg-white border-t border-emerald-100">
        <form onSubmit={handleFormSubmit} className="flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isEnglish 
                ? "Ask anything about Oréades... (e.g., 'Tell me about the springs in Jacuba')" 
                : "Pergunte algo sobre a Oréades... (ex: 'O que é o projeto Semeando o Cerrado?')"
            }
            className="flex-1 bg-white border border-emerald-100 rounded-2xl px-5 py-4 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-theme-lime focus:ring-1 focus:ring-theme-lime transition-all font-sans"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className={`p-4 rounded-2xl font-bold flex items-center justify-center transition-all ${
              input.trim() && !isLoading
                ? "bg-theme-lime text-white hover:bg-theme-forest hover:scale-105"
                : "bg-zinc-50 border border-zinc-200 text-zinc-400 cursor-not-allowed"
            }`}
          >
            <Send className="w-4.5 h-4.5" />
          </button>
        </form>
      </div>

    </div>
  );
}
