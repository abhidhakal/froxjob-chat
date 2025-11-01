"use client";
import { useState, useRef, useEffect } from "react";

export default function HomePage() {
  const [messages, setMessages] = useState<{ user: string; bot: string; timestamp: Date }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        user: "",
        bot: "Hello! I'm Froxjob AI. How can I assist you today?",
        timestamp: new Date()
      }
    ]);
  }, []);

  const botResponses = [
    "That's interesting! Tell me more.",
    "I understand. Let me help you with that.",
    "Great question! Here's some info...",
    "I'm here to assist. What would you like to know?",
    "Thanks for sharing that.",
    "Processing your request, please wait...",
    "Good point! Let me think...",
    "How else can I help you today?",
    "I appreciate your input. Let's work together!",
    "That sounds doable. Here's what I suggest..."
  ];

  const getRandomResponse = () => botResponses[Math.floor(Math.random() * botResponses.length)];

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput("");

    const newMessage = { user: userMessage, bot: "", timestamp: new Date() };
    setMessages(prev => [...prev, newMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getRandomResponse();
      setMessages(prev =>
        prev.map((msg, idx) =>
          idx === prev.length - 1 ? { ...msg, bot: botResponse } : msg
        )
      );
      setIsTyping(false);
    }, 1000 + Math.random() * 1500);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const formatTime = (date: Date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-white text-center py-4 shadow-lg">
        <h1 className="text-2xl sm:text-3xl font-bold">Froxjob AI Chat</h1>
        <p className="text-sm sm:text-base opacity-90 mt-1">Your intelligent assistant</p>
      </header>

      {/* Chat Area */}
      <main className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 sm:gap-5">
        {messages.map((msg, idx) => (
          <div key={idx} className="flex flex-col gap-1">
            {msg.user && (
              <div className="self-end max-w-[80%] sm:max-w-md animate-slide-up">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-3 rounded-2xl rounded-br-none shadow-lg break-words text-sm sm:text-base transition-all transform hover:scale-[1.02]">
                  {msg.user}
                </div>
                <div className="text-xs text-gray-400 mt-1 text-right">{formatTime(msg.timestamp)}</div>
              </div>
            )}
            {msg.bot && (
              <div className="self-start max-w-[80%] sm:max-w-md animate-slide-up">
                <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-3 rounded-2xl rounded-bl-none shadow-md break-words border border-gray-200 dark:border-gray-700 text-sm sm:text-base transition-all transform hover:scale-[1.01]">
                  {msg.bot}
                </div>
                <div className="text-xs text-gray-400 mt-1">{formatTime(msg.timestamp)}</div>
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="self-start max-w-[80%] sm:max-w-md animate-pulse">
            <div className="bg-white dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-none shadow-md border border-gray-200 dark:border-gray-700 flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </main>

      {/* Input Area */}
      <footer className="sticky bottom-0 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 p-4 shadow-lg">
        <div className="flex gap-2 sm:gap-3 max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 border border-gray-300 dark:border-gray-600 rounded-full px-4 sm:px-6 py-3 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all text-sm sm:text-base bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500"
            placeholder="Type a message..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            disabled={isTyping}
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="bg-primary hover:bg-secondary text-white px-6 sm:px-8 py-3 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md text-sm sm:text-base font-medium"
          >
            Send
          </button>
        </div>
      </footer>
    </div>
  );
}
