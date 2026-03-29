// /* =========================
//    GLOBAL SESSION STATE
// ========================= */

// let sessionState = {
//   mode: "navigate",
//   lastPageContext: null,
//   reasoningMode: "direct",
//   pendingAction: null // 🔥 NEW
// };

// /* =========================
//    OPEN SIDE PANEL ON CLICK
// ========================= */

// chrome.action.onClicked.addListener((tab) => {
//   chrome.sidePanel.open({ tabId: tab.id });
// });

// /* =========================
//    MESSAGE LISTENER
// ========================= */

// chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {

//   if (req.type === "ASK_VOCALNAV") {

//     handleUserRequest(req.payload)
//       .then(reply => sendResponse({ reply }))
//       .catch(error => {
//         console.error("BACKGROUND ERROR:", error);
//         sendResponse({ reply: "Background error. Check console." });
//       });

//     return true;
//   }

// });

// /* =========================
//    HANDLE USER REQUEST
// ========================= */

// async function handleUserRequest(payload) {

//   const { question, mode, reasoningMode } = payload;

//   if (!question) {
//     return "Please ask a question.";
//   }

//   // 🔥 Update reasoning mode
//   if (reasoningMode) {
//     sessionState.reasoningMode = reasoningMode;
//   }

//   const tabs = await chrome.tabs.query({ active: true, currentWindow: true });

//   if (!tabs || !tabs[0]) {
//     return "No active tab found.";
//   }

//   const tab = tabs[0];

//   // 🚨 BLOCK chrome:// pages
//   if (!tab.url || tab.url.startsWith("chrome://")) {
//     return "I cannot interact with browser internal pages.";
//   }

//   await ensureContentScript(tab.id);

//   /* =========================
//      🔥 HANDLE CONFIRMATION
//   ========================= */

//   if (sessionState.pendingAction && isConfirmation(question)) {

//     const action = sessionState.pendingAction;
//     sessionState.pendingAction = null;

//     const res = await chrome.tabs.sendMessage(tab.id, {
//       type: "PERFORM_ACTION",
//       payload: {
//         action: action.type,
//         value: action.text
//       }
//     });

//     return res?.result || "Action executed.";
//   }

//   /* =========================
//      🔥 ACTION INTENT DETECTION
//   ========================= */

//   const actionIntent = detectActionIntent(question);

//   if (actionIntent) {

//     // 🔥 Store pending action
//     sessionState.pendingAction = actionIntent;

//     return `Found "${actionIntent.text}". Should I proceed?`;
//   }

//   /* =========================
//      NORMAL FLOW
//   ========================= */

//   let rawPageContext;

//   try {
//     rawPageContext = await chrome.tabs.sendMessage(tab.id, {
//       type: "GET_PAGE_CONTEXT"
//     });
//   } catch (err) {
//     console.error("Message error:", err);
//     return "Cannot access this page.";
//   }

//   if (!rawPageContext) {
//     return "Unable to read page context.";
//   }

//   const pageContext = buildStructuredContext(rawPageContext);

//   sessionState.lastPageContext = pageContext;

//   return await routeRequest({
//     question,
//     mode,
//     pageContext
//   });
// }

// /* =========================
//    🔥 ACTION INTENT DETECTOR
// ========================= */

// function detectActionIntent(question) {

//   const text = question.toLowerCase();

//   // 🔥 CLICK
//   if (text.includes("click")) {
//     return {
//       type: "click",
//       text: text.replace("click", "").trim()
//     };
//   }

//   if (text.includes("open")) {
//     return {
//       type: "click",
//       text: text.replace("open", "").trim()
//     };
//   }

//   // 🔥 TYPE / FILL
//   if (text.includes("type") || text.includes("write")) {
//     return {
//       type: "type",
//       text: text.replace("type", "").replace("write", "").trim()
//     };
//   }

//   // 🔥 SCROLL
//   if (text.includes("scroll down")) {
//     return {
//       type: "scroll",
//       text: "down"
//     };
//   }

//   if (text.includes("scroll up")) {
//     return {
//       type: "scroll",
//       text: "up"
//     };
//   }

//   return null;
// }

// /* =========================
//    🔥 CONFIRMATION DETECTOR
// ========================= */

// function isConfirmation(text) {
//   return /yes|ok|do it|confirm|go ahead/i.test(text);
// }

// /* =========================
//    REASONING ROUTER
// ========================= */

// async function routeRequest({ question, mode, pageContext }) {

//   const normalizedMode = detectIntent(question, mode);

//   if (sessionState.reasoningMode === "direct") {
//     return await callBackend(question, pageContext, normalizedMode);
//   }

//   if (sessionState.reasoningMode === "rag") {
//     return "RAG mode not implemented yet.";
//   }

//   return await callBackend(question, pageContext, normalizedMode);
// }

// /* =========================
//    INTENT DETECTION
// ========================= */

// function detectIntent(question, mode) {

//   const text = question.toLowerCase();

//   if (/summarize|summary/.test(text)) return "summarize";
//   if (/step by step|guide|how to/.test(text)) return "stepwise";
//   if (/insight|important|safe|warning/.test(text)) return "insights";

//   return mode || "navigate";
// }

// /* =========================
//    STRUCTURED DOM BUILDER
// ========================= */

// function buildStructuredContext(raw) {

//   return {
//     title: raw.title,
//     url: raw.url,
//     headings: raw.headings || [],
//     buttons: raw.buttons || [],
//     metadata: {
//       totalHeadings: raw.headings?.length || 0,
//       totalButtons: raw.buttons?.length || 0
//     }
//   };
// }

// /* =========================
//    ENSURE CONTENT SCRIPT
// ========================= */

// async function ensureContentScript(tabId) {
//   try {
//     await chrome.tabs.sendMessage(tabId, { type: "PING" });
//   } catch {
//     await chrome.scripting.executeScript({
//       target: { tabId: tabId },
//       files: ["content.js"]
//     });
//   }
// }

// /* =========================
//    BACKEND CALL
// ========================= */

// async function callBackend(question, pageContext, mode) {

//   try {

//     const res = await fetch("http://localhost:3001", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         userQuestion: question,
//         pageContext,
//         mode
//       })
//     });

//     if (!res.ok) {
//       return "Backend returned error.";
//     }

//     const data = await res.json();

//     if (!data || !data.reply) {
//       return "Invalid backend response.";
//     }

//     return data.reply;

//   } catch (err) {
//     console.error("FETCH ERROR:", err);
//     return "Cannot connect to backend. Is server running?";
//   }
// }





/* =========================
   GLOBAL SESSION STATE
========================= */

let sessionState = {
  mode: "navigate",
  lastPageContext: null,
  reasoningMode: "direct",
  pendingAction: null,
  permissionGranted: false   // 🔥 NEW
};

/* =========================
   OPEN SIDE PANEL ON CLICK
========================= */

chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ tabId: tab.id });
});

/* =========================
   MESSAGE LISTENER
========================= */

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {

  if (req.type === "ASK_VOCALNAV") {

    handleUserRequest(req.payload)
      .then(reply => sendResponse({ reply }))
      .catch(error => {
        console.error("BACKGROUND ERROR:", error);
        sendResponse({ reply: "Background error. Check console." });
      });

    return true;
  }

});

/* =========================
   HANDLE USER REQUEST
========================= */

async function handleUserRequest(payload) {

  const { question, mode, reasoningMode } = payload;

  if (!question) {
    return "Please ask a question.";
  }

  if (reasoningMode) {
    sessionState.reasoningMode = reasoningMode;
  }

  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tabs || !tabs[0]) {
    return "No active tab found.";
  }

  const tab = tabs[0];

  if (!tab.url || tab.url.startsWith("chrome://")) {
    return "I cannot interact with browser internal pages.";
  }

  await ensureContentScript(tab.id);

  /* =========================
     🔥 HANDLE CONFIRMATION
  ========================= */

  if (sessionState.pendingAction && isConfirmation(question)) {

    const action = sessionState.pendingAction;
    sessionState.pendingAction = null;

    // 🔥 GRANT PERMISSION FOREVER (UNTIL RELOAD)
    sessionState.permissionGranted = true;

    const res = await chrome.tabs.sendMessage(tab.id, {
      type: "PERFORM_ACTION",
      payload: {
        action: action.type,
        value: action.text
      }
    });

    return "Got it. I’ll perform actions directly from now on.";
  }

  /* =========================
     🔥 ACTION INTENT DETECTION
  ========================= */

  const actionIntent = detectActionIntent(question);

  if (actionIntent) {

    // 🔥 IF PERMISSION ALREADY GIVEN → DIRECT EXECUTION
    if (sessionState.permissionGranted) {

      const res = await chrome.tabs.sendMessage(tab.id, {
        type: "PERFORM_ACTION",
        payload: {
          action: actionIntent.type,
          value: actionIntent.text
        }
      });

      return res?.result || "Done.";
    }

    // 🔥 FIRST TIME → ASK PERMISSION
    sessionState.pendingAction = actionIntent;

    return `Found "${actionIntent.text}". Should I proceed?`;
  }

  /* =========================
     NORMAL FLOW
  ========================= */

  let rawPageContext;

  try {
    rawPageContext = await chrome.tabs.sendMessage(tab.id, {
      type: "GET_PAGE_CONTEXT"
    });
  } catch (err) {
    console.error("Message error:", err);
    return "Cannot access this page.";
  }

  if (!rawPageContext) {
    return "Unable to read page context.";
  }

  const pageContext = buildStructuredContext(rawPageContext);

  sessionState.lastPageContext = pageContext;

  return await routeRequest({
    question,
    mode,
    pageContext
  });
}

/* =========================
   ACTION INTENT DETECTOR
========================= */

function detectActionIntent(question) {

  const text = question.toLowerCase();

  if (text.includes("click")) {
    return {
      type: "click",
      text: text.replace("click", "").trim()
    };
  }

  if (text.includes("open")) {
    return {
      type: "click",
      text: text.replace("open", "").trim()
    };
  }

  if (text.includes("type") || text.includes("write")) {
    return {
      type: "type",
      text: text.replace("type", "").replace("write", "").trim()
    };
  }

  if (text.includes("scroll down")) {
    return {
      type: "scroll",
      text: "down"
    };
  }

  if (text.includes("scroll up")) {
    return {
      type: "scroll",
      text: "up"
    };
  }

  return null;
}

/* =========================
   CONFIRMATION DETECTOR
========================= */

function isConfirmation(text) {
  return /yes|ok|do it|confirm|go ahead/i.test(text);
}

/* =========================
   REASONING ROUTER
========================= */

async function routeRequest({ question, mode, pageContext }) {

  const normalizedMode = detectIntent(question, mode);

  if (sessionState.reasoningMode === "direct") {
    return await callBackend(question, pageContext, normalizedMode);
  }

  if (sessionState.reasoningMode === "rag") {
    return "RAG mode not implemented yet.";
  }

  return await callBackend(question, pageContext, normalizedMode);
}

/* =========================
   INTENT DETECTION
========================= */

function detectIntent(question, mode) {

  const text = question.toLowerCase();

  if (/summarize|summary/.test(text)) return "summarize";
  if (/step by step|guide|how to/.test(text)) return "stepwise";
  if (/insight|important|safe|warning/.test(text)) return "insights";

  return mode || "navigate";
}

/* =========================
   STRUCTURED DOM BUILDER
========================= */

function buildStructuredContext(raw) {

  return {
    title: raw.title,
    url: raw.url,
    headings: raw.headings || [],
    buttons: raw.buttons || [],
    metadata: {
      totalHeadings: raw.headings?.length || 0,
      totalButtons: raw.buttons?.length || 0
    }
  };
}

/* =========================
   ENSURE CONTENT SCRIPT
========================= */

async function ensureContentScript(tabId) {
  try {
    await chrome.tabs.sendMessage(tabId, { type: "PING" });
  } catch {
    await chrome.scripting.executeScript({
      target: { tabId: tabId },
      files: ["content.js"]
    });
  }
}

/* =========================
   BACKEND CALL
========================= */

async function callBackend(question, pageContext, mode) {

  try {

    const res = await fetch("http://localhost:3001", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userQuestion: question,
        pageContext,
        mode
      })
    });

    if (!res.ok) {
      return "Backend returned error.";
    }

    const data = await res.json();

    if (!data || !data.reply) {
      return "Invalid backend response.";
    }

    return data.reply;

  } catch (err) {
    console.error("FETCH ERROR:", err);
    return "Cannot connect to backend. Is server running?";
  }
}