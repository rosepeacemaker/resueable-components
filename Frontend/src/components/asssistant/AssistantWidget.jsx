
import { useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
import "./AssistantWidget.scss";

const AssistantWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hey! 👋 I'm Alpha AI. How can I help you today?",
    },
  ]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userMessage = input.trim();

    if (!userMessage || isLoading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/assistant/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: userMessage }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      const assistantReply = [...(data.chat?.messages || [])]
        .reverse()
        .find((message) => message.role === "assistant")?.content;

      if (!assistantReply) {
        throw new Error("No AI response received.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantReply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Sorry, I couldn't connect right now. ${error.message}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="assistant-widget">
      {isOpen && (
        <div className="assistant-widget__panel">
          <div className="assistant-widget__header">
            <div className="assistant-widget__identity">
              <div className="assistant-widget__avatar">
                <Sparkles size={20} />
              </div>

              <div>
                <h3>Alpha AI</h3>
                <span>Here to help you build</span>
              </div>
            </div>

            <button
              className="assistant-widget__close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={20} />
            </button>
          </div>

          <div className="assistant-widget__messages">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`assistant-widget__message assistant-widget__message--${message.role}`}
              >
                {message.content}
              </div>
            ))}

            {isLoading && (
              <div className="assistant-widget__typing">
                Alpha AI is thinking...
              </div>
            )}
          </div>

          <form
            className="assistant-widget__input-area"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask Alpha AI anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

 {isOpen ? (
  <X size={25} />
) : (
  <span className="assistant-widget__orb">
    <span className="assistant-widget__orb-core">
      <Sparkles size={26} />
    </span>

    <span className="assistant-widget__orb-particle orb-particle--one" />
    <span className="assistant-widget__orb-particle orb-particle--two" />
    <span className="assistant-widget__orb-particle orb-particle--three" />
  </span>
)}
    </div>
  );
};

export default AssistantWidget;
