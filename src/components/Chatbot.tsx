import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, User, Bot } from "lucide-react";
import { profileData } from "@/data/profileData";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const GREETING = `Hello! I am Abdul Wahab Akbar's profile assistant. You may ask questions about my education, projects, achievements, skills, aspirations, or contact details.`;

const QUICK_SUGGESTIONS = [
  "Education",
  "Projects",
  "Achievements",
  "Skills",
  "Contact Info",
];

// Profile-based response generation
const generateResponse = (query: string): string => {
  const lowerQuery = query.toLowerCase();

  // Education related
  if (
    lowerQuery.includes("education") ||
    lowerQuery.includes("study") ||
    lowerQuery.includes("school") ||
    lowerQuery.includes("college") ||
    lowerQuery.includes("degree") ||
    lowerQuery.includes("qualification")
  ) {
    return `Abdul Wahab Akbar has completed the following education:

1. **Higher Secondary School Certificate (Intermediate)** - Pre-Engineering
   - Institution: Punjab College Burewala
   - Period: August 2023 – September 2025
   - Marks: 1103/1200 (3rd Position)
   - Subjects: Chemistry, Mathematics, Physics

2. **Secondary School Certificate (Matriculation)** - Science Group
   - Institution: Government High School, Burewala
   - Period: March 2021 – July 2023
   - Marks: 1006/1100 (3rd Position)
   - Subjects: Chemistry, Biology, Mathematics, Physics`;
  }

  // Projects related
  if (
    lowerQuery.includes("project") ||
    lowerQuery.includes("work") ||
    lowerQuery.includes("built") ||
    lowerQuery.includes("developed")
  ) {
    return `Abdul Wahab has developed the following projects:

1. **ARIA – AI Research Assistant**
   An AI-based research assistant using prompt engineering that delivers structured academic responses with adaptive reasoning.
   Link: https://aria-research-assistant.lovable.app

2. **Mental Health Assistant Chatbot**
   An AI-based mental health chatbot that enables interactive self-reflection through conversational assessments.
   Link: https://mental-health-assistant-chatbot.lovable.app`;
  }

  // Achievements related
  if (
    lowerQuery.includes("achievement") ||
    lowerQuery.includes("award") ||
    lowerQuery.includes("accomplishment") ||
    lowerQuery.includes("position") ||
    lowerQuery.includes("rank")
  ) {
    return `Abdul Wahab's key achievements include:

• **3rd Position in Matriculation** - Government High School Burewala (1006/1100)
• **3rd Position in Intermediate** - Punjab College Burewala (1103/1200)
• **Volunteer at Akhuwat Foundation** - Flood relief efforts in Pakistan (2025)
• **Lab Assistant** - Punjab College
• **Novel Method for Multiplication** - Developed a new multiplication algorithm (Unpublished research)`;
  }

  // Skills related
  if (
    lowerQuery.includes("skill") ||
    lowerQuery.includes("ability") ||
    lowerQuery.includes("expertise") ||
    lowerQuery.includes("programming") ||
    lowerQuery.includes("language")
  ) {
    return `Abdul Wahab's skills include:

**Technical Skills:**
${profileData.skills.technical.map((s) => `• ${s}`).join("\n")}

**Analytical Skills:**
${profileData.skills.analytical.map((s) => `• ${s}`).join("\n")}

**Soft Skills:**
${profileData.skills.soft.map((s) => `• ${s}`).join("\n")}

**Languages:**
${profileData.languages.map((l) => `• ${l.name}: ${l.level}`).join("\n")}`;
  }

  // Aspirations/Goals related
  if (
    lowerQuery.includes("aspiration") ||
    lowerQuery.includes("goal") ||
    lowerQuery.includes("future") ||
    lowerQuery.includes("plan") ||
    lowerQuery.includes("ambition") ||
    lowerQuery.includes("research interest")
  ) {
    return `Abdul Wahab's aspirations:

**Academic Goals:**
${profileData.aspirations.longTerm}

**Research Focus:**
${profileData.researchInterests}

**Interest Areas:**
${profileData.aspirations.interests.map((i) => `• ${i}`).join("\n")}`;
  }

  // Contact related
  if (
    lowerQuery.includes("contact") ||
    lowerQuery.includes("email") ||
    lowerQuery.includes("phone") ||
    lowerQuery.includes("reach") ||
    lowerQuery.includes("connect")
  ) {
    return `You can contact Abdul Wahab through:

• **Email:** ${profileData.contact.email}
• **Phone:** ${profileData.contact.phone}
• **WhatsApp:** ${profileData.contact.whatsapp}
• **LinkedIn:** ${profileData.social.linkedin}
• **GitHub:** ${profileData.social.github}`;
  }

  // Location related
  if (
    lowerQuery.includes("location") ||
    lowerQuery.includes("where") ||
    lowerQuery.includes("live") ||
    lowerQuery.includes("city") ||
    lowerQuery.includes("country")
  ) {
    return `Abdul Wahab is currently located in **${profileData.location}**.

Originally from ${profileData.birthPlace}, Pakistan.`;
  }

  // About/Bio related
  if (
    lowerQuery.includes("about") ||
    lowerQuery.includes("who") ||
    lowerQuery.includes("introduce") ||
    lowerQuery.includes("tell me about")
  ) {
    return `**${profileData.name}**
${profileData.tagline}

${profileData.bio}`;
  }

  // Name related
  if (lowerQuery.includes("name")) {
    return `My name is **${profileData.name}**. I am an aspiring Computer Scientist with a focus on AI and research.`;
  }

  // Age/Birth related
  if (
    lowerQuery.includes("age") ||
    lowerQuery.includes("born") ||
    lowerQuery.includes("birthday") ||
    lowerQuery.includes("birth")
  ) {
    return `Abdul Wahab was born on **${profileData.birthDate}** in **${profileData.birthPlace}**.`;
  }

  // Default - out of scope
  return `I apologize, but I can only answer questions related to Abdul Wahab Akbar's profile, education, projects, achievements, skills, aspirations, and contact information.

Please feel free to ask about any of these topics. You can also use the quick suggestion buttons above for common queries.`;
};

export const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOpen = () => {
    setIsOpen(true);
    // Fresh session with greeting
    setMessages([{ role: "assistant", content: GREETING }]);
  };

  const handleClose = () => {
    setIsOpen(false);
    // Clear all messages on close
    setMessages([]);
  };

  const handleSend = async (messageText: string = input) => {
    if (!messageText.trim()) return;

    const userMessage: Message = { role: "user", content: messageText.trim() };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const response = generateResponse(messageText);
    const assistantMessage: Message = { role: "assistant", content: response };
    setMessages((prev) => [...prev, assistantMessage]);
    setIsTyping(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        onClick={handleOpen}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg flex items-center justify-center hover:opacity-90 transition-all duration-300 ${
          isOpen ? "hidden" : ""
        }`}
        aria-label="Open chat"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] bg-card rounded-lg shadow-2xl flex flex-col overflow-hidden border border-border"
          >
            {/* Header */}
            <div className="bg-gradient-hero text-primary-foreground p-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-sm">
                    Profile Assistant
                  </h3>
                  <p className="text-xs text-primary-foreground/70">
                    Ask about Abdul Wahab
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 rounded-full hover:bg-primary-foreground/10 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="p-3 border-b border-border flex gap-2 overflow-x-auto shrink-0">
              {QUICK_SUGGESTIONS.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSend(suggestion)}
                  className="px-3 py-1.5 bg-secondary text-foreground text-xs font-medium rounded-full hover:bg-accent hover:text-accent-foreground transition-colors whitespace-nowrap"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-3 ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      message.role === "user"
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {message.role === "user" ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4" />
                    )}
                  </div>
                  <div
                    className={`max-w-[75%] rounded-lg p-3 text-sm font-body ${
                      message.role === "user"
                        ? "bg-accent text-accent-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {message.content.split(/(\*\*.*?\*\*)/).map((part, i) => {
                        if (part.startsWith("**") && part.endsWith("**")) {
                          return (
                            <strong key={i}>{part.slice(2, -2)}</strong>
                          );
                        }
                        return part;
                      })}
                    </div>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-secondary rounded-lg p-3">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      />
                      <span
                        className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border shrink-0">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about my profile..."
                  className="flex-1 px-4 py-2.5 bg-secondary border border-border rounded-md focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all font-body text-sm"
                />
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="w-10 h-10 bg-accent text-accent-foreground rounded-md flex items-center justify-center hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
