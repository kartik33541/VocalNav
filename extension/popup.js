// document.addEventListener("DOMContentLoaded", () => {
//   const output = document.getElementById("output");
//   const askBtn = document.getElementById("askBtn");
//   const userInput = document.getElementById("userInput");
//   const buttons = document.querySelectorAll("button[data-q]");
//   const endBtn = document.getElementById("endGuideBtn");
//   const speakBtn = document.getElementById("speakBtn");
//   const safetyBtn = document.getElementById("checkSafetyBtn");

//   /* =========================
//      VOICE OUTPUT (TEXT → SPEECH)
//      ========================= */

//   speechSynthesis.onvoiceschanged = () => {};

//   function speak(text) {
//     if (!window.speechSynthesis) return;

//     window.speechSynthesis.cancel();

//     const utterance = new SpeechSynthesisUtterance(text);

//     // ---- Language detection ----
//     const hasDevanagari = /[\u0900-\u097F]/.test(text);
//     const hasHindiWords =
//       /\b(hai|nahi|kya|ka|ke|par|yeh|aap|kar)\b/i.test(text);

//     if (hasDevanagari || hasHindiWords) {
//       utterance.lang = "hi-IN";
//     } else {
//       utterance.lang = "en-US";
//     }

//     const voices = speechSynthesis.getVoices();
//     const preferredVoice =
//       voices.find(v => v.lang === utterance.lang) ||
//       voices.find(v => utterance.lang.startsWith(v.lang)) ||
//       voices[0];

//     if (preferredVoice) utterance.voice = preferredVoice;

//     utterance.rate = 0.95;
//     utterance.pitch = 1;
//     utterance.volume = 1;

//     speechSynthesis.speak(utterance);
//   }

//   /* =========================
//      CORE ASK FUNCTION
//      ========================= */
//   function askVocalNav(question, mode = "navigate") {
//     output.textContent = "Thinking...";

//     chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
//       if (!tabs || !tabs[0]) {
//         output.textContent = "No active tab.";
//         return;
//       }

//       chrome.tabs.sendMessage(
//         tabs[0].id,
//         { action: "GET_PAGE_CONTEXT" },
//         (pageContext) => {
//           if (!pageContext) {
//             output.textContent = "Unable to read page.";
//             return;
//           }

//           chrome.runtime.sendMessage(
//             {
//               action: "ASK_VOCALNAV",
//               question,
//               pageContext,
//               mode
//             },
//             (res) => {
//               if (!res || res.error) {
//                 output.textContent =
//                   res?.error || "No response from VocalNav.";
//                 return;
//               }

//               output.textContent = res.reply;
//               speak(res.reply);
//             }
//           );
//         }
//       );
//     });
//   }

//   /* =========================
//      PRESET BUTTONS
//      ========================= */
//   buttons.forEach((btn) => {
//     btn.onclick = () => {
//       askVocalNav(btn.dataset.q, btn.dataset.mode || "navigate");
//     };
//   });

//   /* =========================
//      FREE TEXT INPUT
//      ========================= */
//   askBtn.onclick = () => {
//     const text = userInput.value.trim();
//     if (!text) {
//       output.textContent = "Please type a question.";
//       return;
//     }
//     askVocalNav(text);
//     userInput.value = "";
//   };

//   /* =========================
//      VOICE INPUT
//      ========================= */
//   const SpeechRecognition =
//     window.SpeechRecognition || window.webkitSpeechRecognition;

//   if (SpeechRecognition && speakBtn) {
//     speakBtn.onclick = () => {
//       try {
//         const recognition = new SpeechRecognition();
//         recognition.lang = "en-US";
//         recognition.interimResults = false;
//         recognition.maxAlternatives = 1;

//         output.textContent = "Listening...";
//         speakBtn.textContent = "Listening…";

//         recognition.start();

//         recognition.onresult = (event) => {
//           const transcript = event.results[0][0].transcript;
//           userInput.value = transcript;
//           speakBtn.textContent = "Speak";
//           askVocalNav(transcript);
//         };

//         recognition.onerror = () => {
//           output.textContent =
//             "Microphone access failed. Please allow microphone permission.";
//           speakBtn.textContent = "Speak";
//         };

//         recognition.onend = () => {
//           speakBtn.textContent = "Speak";
//         };
//       } catch {
//         output.textContent = "Voice input not supported on this device.";
//         speakBtn.textContent = "Speak";
//       }
//     };
//   }

//   /* =========================
//      CHECK SITE SAFETY (NEW)
//      ========================= */
//   if (safetyBtn) {
//     safetyBtn.onclick = () => {
//       askVocalNav("Check site safety", "safety");
//     };
//   }

//   /* =========================
//      END STEP-BY-STEP (UNCHANGED)
//      ========================= */
//   if (endBtn) {
//     endBtn.onclick = () => {
//       output.textContent =
//         "Step-by-step guidance ended. Now you can ask anything else you want.";

//       chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
//         if (!tabs || !tabs[0]) return;

//         chrome.tabs.sendMessage(
//           tabs[0].id,
//           { action: "GET_PAGE_CONTEXT" },
//           (pageContext) => {
//             if (!pageContext) return;

//             chrome.runtime.sendMessage(
//               {
//                 action: "ASK_VOCALNAV",
//                 question: "__END_GUIDE__",
//                 pageContext,
//                 mode: "end_guide"
//               },
//               () => {}
//             );
//           }
//         );
//       });
//     };
//   }
// });




document.addEventListener("DOMContentLoaded", () => {
  const output = document.getElementById("output");
  const askBtn = document.getElementById("askBtn");
  const userInput = document.getElementById("userInput");
  const buttons = document.querySelectorAll("button[data-q]");
  const endBtn = document.getElementById("endGuideBtn");
  const speakBtn = document.getElementById("speakBtn");
  const insightsBtn = document.getElementById("insightsBtn");

  /* =========================
     🔊 TEXT → SPEECH
     ========================= */
  function speak(text) {
    if (!window.speechSynthesis) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Language detection (English / Hindi / Hinglish)
    const hasDevanagari = /[\u0900-\u097F]/.test(text);
    const hasHindiWords =
      /\b(hai|nahi|kya|ka|ke|par|yeh|aap|kar)\b/i.test(text);

    utterance.lang = hasDevanagari || hasHindiWords ? "hi-IN" : "en-US";

    const voices = speechSynthesis.getVoices();
    const voice =
      voices.find(v => v.lang === utterance.lang) ||
      voices.find(v => v.lang.startsWith(utterance.lang)) ||
      voices[0];

    if (voice) utterance.voice = voice;

    utterance.rate = 0.95;
    utterance.pitch = 1;

    speechSynthesis.speak(utterance);
  }

  /* =========================
     CORE REQUEST HANDLER
     ========================= */
  function askVocalNav(question, mode = "navigate") {
    output.textContent = "Thinking...";

    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (!tabs || !tabs[0]) {
        output.textContent = "No active tab.";
        return;
      }

      chrome.tabs.sendMessage(
        tabs[0].id,
        { action: "GET_PAGE_CONTEXT" },
        (pageContext) => {
          if (!pageContext) {
            output.textContent = "Unable to read page.";
            return;
          }

          chrome.runtime.sendMessage(
            {
              action: "ASK_VOCALNAV",
              question,
              pageContext,
              mode
            },
            (res) => {
              if (!res || res.error) {
                output.textContent =
                  res?.error || "No response from VocalNav.";
                return;
              }

              output.textContent = res.reply;
              speak(res.reply);
            }
          );
        }
      );
    });
  }

  /* =========================
     PRESET QUESTION BUTTONS
     ========================= */
  buttons.forEach((btn) => {
    btn.onclick = () => {
      askVocalNav(btn.dataset.q, btn.dataset.mode || "navigate");
    };
  });

  /* =========================
     FREE TEXT INPUT
     ========================= */
  askBtn.onclick = () => {
    const text = userInput.value.trim();
    if (!text) {
      output.textContent = "Please type a question.";
      return;
    }
    askVocalNav(text);
    userInput.value = "";
  };

  /* =========================
     🎤 VOICE INPUT
     ========================= */
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition && speakBtn) {
    speakBtn.onclick = () => {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.interimResults = false;

        output.textContent = "Listening...";
        speakBtn.textContent = "Listening…";

        recognition.start();

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          userInput.value = transcript;
          speakBtn.textContent = "Speak";
          askVocalNav(transcript);
        };

        recognition.onerror = () => {
          output.textContent =
            "Microphone access failed. Please allow microphone permission.";
          speakBtn.textContent = "Speak";
        };

        recognition.onend = () => {
          speakBtn.textContent = "Speak";
        };
      } catch {
        output.textContent = "Voice input not supported.";
        speakBtn.textContent = "Speak";
      }
    };
  }

  /* =========================
     🧠 PAGE INSIGHTS
     (Important Info + Safety)
     ========================= */
  if (insightsBtn) {
    insightsBtn.onclick = () => {
      askVocalNav(
        "Give me important insights and safety information about this page",
        "insights"
      );
    };
  }

  /* =========================
     🛑 END STEP-BY-STEP
     ========================= */
  if (endBtn) {
    endBtn.onclick = () => {
      output.textContent =
        "Step-by-step guidance ended. Now you can ask anything else you want.";

      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs || !tabs[0]) return;

        chrome.tabs.sendMessage(
          tabs[0].id,
          { action: "GET_PAGE_CONTEXT" },
          (pageContext) => {
            if (!pageContext) return;

            chrome.runtime.sendMessage(
              {
                action: "ASK_VOCALNAV",
                question: "__END_GUIDE__",
                pageContext,
                mode: "end_guide"
              },
              () => {}
            );
          }
        );
      });
    };
  }
});

