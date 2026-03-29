import { useState, useRef, useEffect } from "react";
import {
  Send,
  Sparkles,
  Compass,
  FileText,
  ShieldAlert,
  Bot,
  Activity,
  Mic
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import "./style.css";

/* 🔥 VOICE IMPORTS */
import { startListening } from "./voice/speechToText";
import { speak } from "./voice/textToSpeech";

export default function App() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [monitoring, setMonitoring] = useState(false);
  const [reasoningMode, setReasoningMode] = useState("direct");
  const [isListening, setIsListening] = useState(false); // 🔥 NEW

  const chatRef = useRef(null);

  function ask(question, mode = "navigate") {

    if (!question.trim()) return;

    setIsLoading(true);

    setMessages(prev => [
      ...prev,
      { role: "user", content: question }
    ]);

    chrome.runtime.sendMessage({
      type: "ASK_VOCALNAV",
      payload: {
        question,
        mode,
        reasoningMode
      }
    }, (res) => {

      const reply = res?.reply || "No response.";

      setMessages(prev => [
        ...prev,
        { role: "assistant", content: reply }
      ]);

      // 🔥 SPEAK RESPONSE
      speak(reply);

      setIsLoading(false);
    });
  }

  /* 🔥 VOICE HANDLER */
  function handleVoiceInput() {
    if (isListening) return;

    setIsListening(true);

    startListening(
      (transcript) => {
        setInput(transcript);
        ask(transcript);
        setIsListening(false);
      },
      (err) => {
        console.error(err);
        setIsListening(false);
      },
      () => {
        setIsListening(false);
      }
    );
  }

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <div className="logo-container">
          <div className="logo-icon"><Bot size={18} /></div>
          <div className="logo-text">VocalNav</div>
        </div>

        <div className="header-controls">
          <div
            className={`monitor-toggle ${monitoring ? "active" : ""}`}
            onClick={() => setMonitoring(!monitoring)}
          >
            <Activity size={14} />
            {monitoring ? "Monitoring" : "Monitor"}
          </div>

          <div
            className="mode-switch"
            onClick={() =>
              setReasoningMode(reasoningMode === "direct" ? "rag" : "direct")
            }
          >
            {reasoningMode === "direct" ? "Direct" : "RAG"}
          </div>
        </div>
      </div>

      {/* QUICK ACTIONS */}
      <div className="quick-actions-wrapper">
        <div className="quick-actions">

          <button onClick={() => ask("What is this page about?")}>
            <Compass size={14} /> What is this page about?
          </button>

          <button onClick={() => ask("What should I do next?")}>
            <Sparkles size={14} /> What should I do next?
          </button>

          <button onClick={() => ask("Summarize this page", "summarize")}>
            <FileText size={14} /> Summarize page
          </button>

          <button onClick={() =>
            ask("Give me important insights and safety information", "insights")
          }>
            <ShieldAlert size={14} /> Page Insights
          </button>

        </div>
      </div>

      {/* CHAT */}
      <div className="chat" ref={chatRef}>

        {messages.length === 0 && (
          <div className="empty-state">
            <Bot size={40} className="empty-icon" />
            <h3>Ready to Assist</h3>
            <p>Ask a question or select a quick action to analyze this page.</p>
          </div>
        )}

        {messages.map((msg, index) => (
          <div key={index} className={`message-wrapper ${msg.role}`}>
            {msg.role === 'assistant' && (
              <div className="avatar assistant-avatar">
                <Bot size={16} />
              </div>
            )}
            <div className={`message ${msg.role}`}>
              <ReactMarkdown>{msg.content}</ReactMarkdown>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message-wrapper assistant">
            <div className="avatar assistant-avatar">
              <Bot size={16} />
            </div>
            <div className="message assistant loading">
              Analyzing page...
            </div>
          </div>
        )}

      </div>

      {/* INPUT */}
      <div className="input-container">
        <div className="input-box">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && ask(input)}
            placeholder="Ask anything about this page..."
          />

          {/* 🔥 MIC BUTTON */}
          <button
            onClick={handleVoiceInput}
            title="Speak"
            style={{ marginRight: "6px" }}
          >
            <Mic size={16} />
          </button>

          <button
            onClick={() => {
              ask(input);
              setInput("");
            }}
            disabled={!input.trim()}
          >
            <Send size={16} />
          </button>
        </div>
      </div>

    </div>
  );
}






// import { useState, useRef, useEffect } from "react";
// import {
//   Send,
//   Sparkles,
//   Compass,
//   FileText,
//   ShieldAlert,
//   Bot,
//   Activity,
//   Mic
// } from "lucide-react";
// import ReactMarkdown from "react-markdown";
// import "./style.css";

// /* 🔥 VOICE IMPORTS */
// import { startContinuousListening, stopListening } from "./voice/speechToText";
// import { speak } from "./voice/textToSpeech";

// export default function App() {

//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [monitoring, setMonitoring] = useState(false);
//   const [reasoningMode, setReasoningMode] = useState("direct");
//   const [isListening, setIsListening] = useState(false); // 🔥 NEW

//   const chatRef = useRef(null);

//   function ask(question, mode = "navigate") {

//     if (!question.trim()) return;

//     setIsLoading(true);

//     setMessages(prev => [
//       ...prev,
//       { role: "user", content: question }
//     ]);

//     chrome.runtime.sendMessage({
//       type: "ASK_VOCALNAV",
//       payload: {
//         question,
//         mode,
//         reasoningMode
//       }
//     }, (res) => {

//       const reply = res?.reply || "No response.";

//       setMessages(prev => [
//         ...prev,
//         { role: "assistant", content: reply }
//       ]);

//       // 🔥 SPEAK RESPONSE
//       speak(reply);

//       setIsLoading(false);
//     });
//   }

//   /* 🔥 VOICE HANDLER */
//   function handleVoiceInput() {

//     if (!isListening) {
//       setIsListening(true);

//       startContinuousListening(
//         (transcript) => {
//           console.log("Heard:", transcript);

//           const text = transcript.toLowerCase();

//           // 🔥 STOP COMMAND
//           if (/stop|pause|disable/.test(text)) {
//             stopListening();
//             setIsListening(false);
//             return;
//           }

//           // 🔥 ignore noise
//           if (text.length < 3) return;

//           ask(transcript);
//         },
//         (err) => {
//           console.error(err);
//           setIsListening(false);
//         }
//       );

//     } else {
//       stopListening();
//       setIsListening(false);
//     }
//   }

//   useEffect(() => {
//     if (chatRef.current) {
//       chatRef.current.scrollTop = chatRef.current.scrollHeight;
//     }
//   }, [messages, isLoading]);

//   return (
//     <div className="container">

//       {/* HEADER */}
//       <div className="header">
//         <div className="logo-container">
//           <div className="logo-icon"><Bot size={18} /></div>
//           <div className="logo-text">VocalNav</div>
//         </div>

//         <div className="header-controls">
//           <div
//             className={`monitor-toggle ${monitoring ? "active" : ""}`}
//             onClick={() => setMonitoring(!monitoring)}
//           >
//             <Activity size={14} />
//             {monitoring ? "Monitoring" : "Monitor"}
//           </div>

//           <div
//             className="mode-switch"
//             onClick={() =>
//               setReasoningMode(reasoningMode === "direct" ? "rag" : "direct")
//             }
//           >
//             {reasoningMode === "direct" ? "Direct" : "RAG"}
//           </div>
//         </div>
//       </div>

//       {/* QUICK ACTIONS */}
//       <div className="quick-actions-wrapper">
//         <div className="quick-actions">

//           <button onClick={() => ask("What is this page about?")}>
//             <Compass size={14} /> What is this page about?
//           </button>

//           <button onClick={() => ask("What should I do next?")}>
//             <Sparkles size={14} /> What should I do next?
//           </button>

//           <button onClick={() => ask("Summarize this page", "summarize")}>
//             <FileText size={14} /> Summarize page
//           </button>

//           <button onClick={() =>
//             ask("Give me important insights and safety information", "insights")
//           }>
//             <ShieldAlert size={14} /> Page Insights
//           </button>

//         </div>
//       </div>

//       {/* CHAT */}
//       <div className="chat" ref={chatRef}>

//         {messages.length === 0 && (
//           <div className="empty-state">
//             <Bot size={40} className="empty-icon" />
//             <h3>Ready to Assist</h3>
//             <p>Ask a question or select a quick action to analyze this page.</p>
//           </div>
//         )}

//         {messages.map((msg, index) => (
//           <div key={index} className={`message-wrapper ${msg.role}`}>
//             {msg.role === 'assistant' && (
//               <div className="avatar assistant-avatar">
//                 <Bot size={16} />
//               </div>
//             )}
//             <div className={`message ${msg.role}`}>
//               <ReactMarkdown>{msg.content}</ReactMarkdown>
//             </div>
//           </div>
//         ))}

//         {isLoading && (
//           <div className="message-wrapper assistant">
//             <div className="avatar assistant-avatar">
//               <Bot size={16} />
//             </div>
//             <div className="message assistant loading">
//               Analyzing page...
//             </div>
//           </div>
//         )}

//       </div>

//       {/* INPUT */}
//       <div className="input-container">
//         <div className="input-box">
//           <input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === 'Enter' && ask(input)}
//             placeholder="Ask anything about this page..."
//           />

//           {/* 🔥 MIC BUTTON */}
//           <button
//             onClick={handleVoiceInput}
//             title="Speak"
//             style={{
//               marginRight: "6px",
//               background: isListening ? "#ef4444" : "transparent"
//             }}
//           >
//             <Mic size={16} />
//           </button>

//           <button
//             onClick={() => {
//               ask(input);
//               setInput("");
//             }}
//             disabled={!input.trim()}
//           >
//             <Send size={16} />
//           </button>
//         </div>
//       </div>

//     </div>
//   );
// }