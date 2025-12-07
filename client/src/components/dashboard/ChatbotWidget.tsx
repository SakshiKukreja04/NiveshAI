import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hi! I'm your NiveshAI assistant. Ask me follow-up questions about this startup, its risks, valuation, or next steps.",
    },
  ]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
    };

    // Simulate AI response
    const aiResponses: { [key: string]: string } = {
      risk: "The risk score is elevated primarily due to:\n• Competitive pressure from well-funded incumbents\n• OpenAI API dependency for core functionality\n• First-time founder as CTO",
      concern: "Key concerns to address:\n1. Team stability - no prior co-founder relationship\n2. Tech dependency on third-party AI providers\n3. Enterprise sales cycles in current macro environment",
      data: "You should request from the founder:\n• Monthly cohort retention data\n• Customer reference calls (3-5 accounts)\n• Detailed product roadmap\n• Cap table and existing investor terms",
      default: "Based on the analysis, this startup shows strong fundamentals with an 85% confidence score. The main areas of focus should be competitive positioning and reducing AI infrastructure dependency.",
    };

    let responseContent = aiResponses.default;
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("risk")) {
      responseContent = aiResponses.risk;
    } else if (lowerInput.includes("concern") || lowerInput.includes("bullet")) {
      responseContent = aiResponses.concern;
    } else if (lowerInput.includes("data") || lowerInput.includes("request") || lowerInput.includes("founder")) {
      responseContent = aiResponses.data;
    }

    const aiMessage: Message = {
      id: messages.length + 2,
      role: "assistant",
      content: responseContent,
    };

    setMessages([...messages, userMessage, aiMessage]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-accent text-accent-foreground shadow-lg hover:bg-accent/90 transition-all hover:scale-105 flex items-center justify-center z-50"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] bg-card border border-border rounded-xl shadow-elevated z-50 flex flex-col animate-scale-in">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-secondary/30 rounded-t-xl">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-accent/10 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground text-sm">Ask NiveshAI</h3>
            <p className="text-xs text-muted-foreground">Follow-up questions</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="h-8 w-8 rounded-full hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-4 max-h-80 overflow-y-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-lg px-3 py-2 text-sm ${
                message.role === "user"
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-foreground"
              }`}
            >
              <p className="whitespace-pre-line">{message.content}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Suggested questions */}
      <div className="px-4 pb-2">
        <div className="flex flex-wrap gap-2">
          {["Why is the risk score high?", "What data should I request?", "Key concerns?"].map((q) => (
            <button
              key={q}
              onClick={() => setInput(q)}
              className="text-xs px-2 py-1 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
            className="flex-1 bg-secondary rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim()}
            size="sm"
            variant="accent"
            className="h-9 w-9 p-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotWidget;
