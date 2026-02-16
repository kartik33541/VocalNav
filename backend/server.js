// import express from "express";
// import cors from "cors";
// import fetch from "node-fetch";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const PORT = 3001;
// const GROQ_API_KEY = process.env.GROQ_API_KEY;
// const MODEL = "llama-3.3-70b-versatile";

// /* =========================
//    IN-MEMORY GUIDED STATE
//    ========================= */
// let guidedSession = {
//   active: false,
//   task: null,
//   steps: [],
//   index: 0
// };

// function resetGuidedSession() {
//   return {
//     active: false,
//     task: null,
//     steps: [],
//     index: 0
//   };
// }

// /* =========================
//    MAIN ENDPOINT
//    ========================= */
// app.post("/", async (req, res) => {
//   try {
//     const { userQuestion, pageContext, mode } = req.body;

//     if (!pageContext) {
//       return res.json({ reply: "Missing page information." });
//     }

//     /* =========================
//        🔴 FORCE END STEP-BY-STEP
//        ========================= */
//     if (guidedSession.active && isEndCommand(userQuestion || "")) {
//       guidedSession = resetGuidedSession();
//       return res.json({
//         reply:
//           "Step-by-step guidance ended. Now you can ask anything else you want."
//       });
//     }

//     /* =========================
//        STEP-BY-STEP CONTINUE
//        ========================= */
//     if (guidedSession.active && isNextCommand(userQuestion || "")) {
//       guidedSession.index++;

//       if (guidedSession.index >= guidedSession.steps.length) {
//         guidedSession = resetGuidedSession();
//         return res.json({
//           reply:
//             "Guidance completed. You can ask another question if you like."
//         });
//       }

//       return res.json({
//         reply: guidedSession.steps[guidedSession.index]
//       });
//     }

//     /* =========================
//        STEP-BY-STEP START
//        ========================= */
//     if (userQuestion && isStepWiseRequest(userQuestion)) {
//       const prompt = buildStepPlanPrompt(userQuestion, pageContext);
//       const aiStepsText = await callGroq(prompt);

//       const steps = aiStepsText
//         .split("\n")
//         .map(s => s.trim())
//         .filter(Boolean);

//       guidedSession = {
//         active: true,
//         task: userQuestion,
//         steps,
//         index: 0
//       };

//       return res.json({ reply: steps[0] });
//     }

//     /* =========================
//        🛡️ SAFETY MODE (NEW)
//        ========================= */
//     if (mode === "safety") {
//       const prompt = buildSafetyPrompt(pageContext);
//       const aiResponse = await callGroq(prompt);
//       return res.json({ reply: aiResponse });
//     }

//     /* =========================
//        NORMAL MODES (UNCHANGED)
//        ========================= */
//     if (!userQuestion) {
//       return res.json({ reply: "Please ask a question." });
//     }

//     const prompt =
//       mode === "summarize"
//         ? buildSummaryPrompt(pageContext)
//         : buildNavigatorPrompt(userQuestion, pageContext);

//     const aiResponse = await callGroq(prompt);
//     res.json({ reply: aiResponse });

//   } catch (err) {
//     res.json({ reply: "VocalNav is temporarily unavailable." });
//   }
// });

// /* =========================
//    GROQ CALL
//    ========================= */
// async function callGroq(prompt) {
//   const response = await fetch(
//     "https://api.groq.com/openai/v1/chat/completions",
//     {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${GROQ_API_KEY}`
//       },
//       body: JSON.stringify({
//         model: MODEL,
//         messages: [
//           {
//             role: "system",
//             content:
//               "You are VocalNav, a voice-first navigation assistant."
//           },
//           { role: "user", content: prompt }
//         ],
//         temperature: 0.3
//       })
//     }
//   );

//   const data = await response.json();
//   return data.choices[0].message.content;
// }

// /* =========================
//    HELPERS
//    ========================= */
// function isStepWiseRequest(text) {
//   return /step by step|guide me|walk me through/i.test(text);
// }

// function isNextCommand(text) {
//   return /next|okay|done|continue/i.test(text);
// }

// function isEndCommand(text) {
//   return /end step|stop guide|end guidance|stop guidance/i.test(text);
// }

// /* =========================
//    PROMPTS (UNCHANGED + NEW)
//    ========================= */

// function buildNavigatorPrompt(userQuestion, page) {
//   return `
// You are helping a user navigate a web page through explanation only.
// You cannot click, scroll, or interact with the page.

// LANGUAGE RULE (VERY IMPORTANT):
// - Detect the language style used by the user.
// - English → respond in simple English
// - Hindi → simple spoken Hindi
// - Hinglish → natural Hinglish
// - Match the user's language exactly

// PRIMARY ROLE:
// - Navigator and explainer
// - Suggest ONLY the next logical action

// IMPORTANT INFERENCE RULE:
// - If a button strongly implies a common action
//   (Download, Sign in, Enroll, Go to course)
//   you may assume its usual behavior

// STYLE:
// - Short sentences
// - 2–5 lines
// - No technical jargon
// - No "click" or "scroll"

// Page title:
// ${page.title}

// URL:
// ${page.url}

// Headings:
// ${page.headings.join(", ")}

// Buttons / links:
// ${page.buttons.join(", ")}

// User question:
// "${userQuestion}"

// Guide the user.
// `;
// }

// function buildSummaryPrompt(page) {
//   return `
// Summarize the purpose of this page.

// Page title:
// ${page.title}

// URL:
// ${page.url}

// Headings:
// ${page.headings.join(", ")}

// Rules:
// - Simple language
// - Descriptive
// - 4–6 lines
// `;
// }

// function buildStepPlanPrompt(userQuestion, page) {
//   return `
// You are guiding a user step by step.

// User intent:
// "${userQuestion}"

// Page title:
// ${page.title}

// Buttons / links:
// ${page.buttons.join(", ")}

// Rules:
// - Ordered steps
// - One action per step
// - No repetition
// - No "click" or "scroll"
// - Output ONLY steps
// - One step per line
// `;
// }

// /* =========================
//    🛡️ SAFETY PROMPT (NEW)
//    ========================= */
// function buildSafetyPrompt(page) {
//   return `
// You are a web safety assistant for blind and non-technical users.

// Analyze this page for possible risks or scams.

// Page title:
// ${page.title}

// URL:
// ${page.url}

// Headings:
// ${page.headings.join(", ")}

// Buttons / links:
// ${page.buttons.join(", ")}

// Your task:
// - Identify potential safety concerns
// - Look for scam signals or red flags
// - Mention if sensitive information is requested
// - Warn about fake download buttons if likely
// - If the page seems safe, say so clearly

// Rules:
// - Calm, reassuring tone
// - Simple language
// - No fear-mongering
// - 4–6 short lines
// - Say "may be risky" instead of accusing
// `;
// }

// app.listen(PORT, () => {
//   console.log(`✅ VocalNav backend running on http://localhost:${PORT}`);
// });





import express from "express";
import cors from "cors";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;
const GROQ_API_KEY = process.env.GROQ_API_KEY;
const MODEL = "llama-3.3-70b-versatile";

/* =========================
   IN-MEMORY GUIDED STATE
   ========================= */
let guidedSession = {
  active: false,
  task: null,
  steps: [],
  index: 0
};

function resetGuidedSession() {
  return {
    active: false,
    task: null,
    steps: [],
    index: 0
  };
}

/* =========================
   MAIN ENDPOINT
   ========================= */
app.post("/", async (req, res) => {
  try {
    const { userQuestion, pageContext, mode } = req.body;

    if (!pageContext) {
      return res.json({ reply: "Missing page information." });
    }

    /* =========================
       🔴 FORCE END STEP-BY-STEP
       ========================= */
    if (guidedSession.active && isEndCommand(userQuestion || "")) {
      guidedSession = resetGuidedSession();
      return res.json({
        reply:
          "Step-by-step guidance ended. Now you can ask anything else you want."
      });
    }

    /* =========================
       STEP-BY-STEP CONTINUE
       ========================= */
    if (guidedSession.active && isNextCommand(userQuestion || "")) {
      guidedSession.index++;

      if (guidedSession.index >= guidedSession.steps.length) {
        guidedSession = resetGuidedSession();
        return res.json({
          reply:
            "Guidance completed. You can ask another question if you like."
        });
      }

      return res.json({
        reply: guidedSession.steps[guidedSession.index]
      });
    }

    /* =========================
       STEP-BY-STEP START
       ========================= */
    if (userQuestion && isStepWiseRequest(userQuestion)) {
      const prompt = buildStepPlanPrompt(userQuestion, pageContext);
      const aiStepsText = await callGroq(prompt);

      const steps = aiStepsText
        .split("\n")
        .map(s => s.trim())
        .filter(Boolean);

      guidedSession = {
        active: true,
        task: userQuestion,
        steps,
        index: 0
      };

      return res.json({ reply: steps[0] });
    }

    /* =========================
       🧠 INSIGHTS MODE
       Important Info + Safety
       ========================= */
    if (mode === "insights") {
      const prompt = buildInsightsPrompt(pageContext);
      const aiResponse = await callGroq(prompt);
      return res.json({ reply: aiResponse });
    }

    /* =========================
       NORMAL NAVIGATION
       ========================= */
    if (!userQuestion) {
      return res.json({ reply: "Please ask a question." });
    }

    const prompt =
      mode === "summarize"
        ? buildSummaryPrompt(pageContext)
        : buildNavigatorPrompt(userQuestion, pageContext);

    const aiResponse = await callGroq(prompt);
    res.json({ reply: aiResponse });

  } catch (err) {
    res.json({ reply: "VocalNav is temporarily unavailable." });
  }
});

/* =========================
   GROQ CALL
   ========================= */
async function callGroq(prompt) {
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are VocalNav, a voice-first navigation assistant."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.3
      })
    }
  );

  const data = await response.json();
  return data.choices[0].message.content;
}

/* =========================
   HELPERS
   ========================= */
function isStepWiseRequest(text) {
  return /step by step|guide me|walk me through/i.test(text);
}

function isNextCommand(text) {
  return /next|okay|done|continue/i.test(text);
}

function isEndCommand(text) {
  return /end step|stop guide|end guidance|stop guidance/i.test(text);
}

/* =========================
   PROMPTS
   ========================= */

function buildNavigatorPrompt(userQuestion, page) {
  return `
You are helping a user navigate a web page through explanation only.
You cannot click, scroll, or interact with the page.

LANGUAGE RULE:
- Reply in the same language as the user (English / Hindi / Hinglish)

ROLE:
- Explain what the page does
- Suggest only the NEXT logical action

STYLE:
- Short sentences
- 2–5 lines
- No technical words

Page:
${page.title}
${page.url}

Headings:
${page.headings.join(", ")}

Buttons:
${page.buttons.join(", ")}

User question:
"${userQuestion}"
`;
}

function buildSummaryPrompt(page) {
  return `
Explain what this page is about.

Page:
${page.title}
${page.url}

Headings:
${page.headings.join(", ")}

Rules:
- Simple language
- 4–6 lines
`;
}

function buildStepPlanPrompt(userQuestion, page) {
  return `
Create clear step-by-step guidance.

User goal:
"${userQuestion}"

Page:
${page.title}

Buttons:
${page.buttons.join(", ")}

Rules:
- One step per line
- No repetition
- No "click" or "scroll"
`;
}

/* =========================
   🧠 INSIGHTS PROMPT
   (Important Info + Safety)
   ========================= */
function buildInsightsPrompt(page) {
  return `
You are VocalNav, helping users understand important details
and stay safe on a webpage.

LANGUAGE RULE:
- Respond in the same language style as the user

Page title:
${page.title}

URL:
${page.url}

Headings:
${page.headings.join(", ")}

Buttons / links:
${page.buttons.join(", ")}

TASK:
Give IMPORTANT INSIGHTS.

Include:
- Purpose of the page
- Key actions users may want
- Constraints or things users often miss
- Login, payment, download warnings
- Safety or scam concerns (if any)
- If the page seems safe, say so clearly

OUTPUT RULES:
- Bullet points only (•)
- One idea per bullet
- Max 12–13 bullets
- Short, clear sentences
- Calm, helpful tone
`;
}

app.listen(PORT, () => {
  console.log(`✅ VocalNav backend running on http://localhost:${PORT}`);
});
