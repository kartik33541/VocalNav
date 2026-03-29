// /* =========================
//    HELPERS
// ========================= */

// function cleanText(text) {
//   return (text || "").toLowerCase().trim();
// }

// /* =========================
//    PAGE CONTEXT
// ========================= */

// function getPageContext() {
//   const title = document.title;
//   const url = location.href;

//   const headings = Array.from(
//     document.querySelectorAll("h1, h2, h3")
//   )
//     .map(h => h.innerText.trim())
//     .filter(Boolean)
//     .slice(0, 10);

//   const buttons = Array.from(
//     document.querySelectorAll("button, a")
//   )
//     .map(el => el.innerText.trim())
//     .filter(Boolean)
//     .slice(0, 12);

//   return { title, url, headings, buttons };
// }

// /* =========================
//    FIND ELEMENT (IMPROVED)
// ========================= */

// function findElementByText(text) {
//   text = cleanText(text);
//   const words = text.split(" ").filter(w => w.length > 2);

//   const candidates = Array.from(
//     document.querySelectorAll(
//       "button, a, [role='button'], input[type='button'], input[type='submit'], div, span"
//     )
//   );

//   let bestMatch = null;
//   let bestScore = 0;

//   for (let el of candidates) {
//     const label = cleanText(
//       el.innerText || el.value || el.placeholder || ""
//     );

//     if (!label || label.length < 3) continue;

//     let score = 0;

//     for (let word of words) {
//       if (label.includes(word)) score += 2;
//     }

//     if (label.includes(text)) score += 5;

//     const tag = el.tagName.toLowerCase();
//     if (tag === "button" || tag === "a") score += 2;

//     const rect = el.getBoundingClientRect();
//     if (rect.width > 0 && rect.height > 0) score += 1;

//     if (score > bestScore) {
//       bestScore = score;
//       bestMatch = el;
//     }
//   }

//   if (bestScore < 3) return null;

//   return bestMatch;
// }

// /* =========================
//    FIND INPUT FIELD (NEW)
// ========================= */

// function findBestInputField(text) {
//   const inputs = Array.from(
//     document.querySelectorAll("input, textarea")
//   );

//   let best = null;
//   let bestScore = 0;

//   const words = cleanText(text).split(" ");

//   for (let el of inputs) {
//     const label = cleanText(
//       el.placeholder ||
//       el.name ||
//       el.id ||
//       el.getAttribute("aria-label") ||
//       ""
//     );

//     let score = 0;

//     for (let word of words) {
//       if (label.includes(word)) score += 2;
//     }

//     // prioritize visible fields
//     const rect = el.getBoundingClientRect();
//     if (rect.width > 0 && rect.height > 0) score += 1;

//     if (score > bestScore) {
//       bestScore = score;
//       best = el;
//     }
//   }

//   // fallback
//   if (!best && inputs.length > 0) return inputs[0];

//   return best;
// }

// /* =========================
//    ACTIONS
// ========================= */

// function performClick(text) {
//   const element = findElementByText(text);

//   if (!element) return "Element not found.";

//   element.scrollIntoView({ behavior: "smooth", block: "center" });

//   if (
//     element.tagName.toLowerCase() === "input" &&
//     element.type === "checkbox"
//   ) {
//     element.checked = true;
//     element.dispatchEvent(new Event("change", { bubbles: true }));
//   } else {
//     element.click();
//   }

//   return `Clicked "${text}".`;
// }

// /* =========================
//    TYPE / FILL (UPGRADED)
// ========================= */

// function performType(text) {
//   const input = findBestInputField(text);

//   if (!input) return "Input field not found.";

//   input.focus();
//   input.scrollIntoView({ behavior: "smooth", block: "center" });

//   input.value = text;

//   input.dispatchEvent(new Event("input", { bubbles: true }));
//   input.dispatchEvent(new Event("change", { bubbles: true }));

//   return `Typed "${text}".`;
// }

// /* =========================
//    SCROLL (NEW)
// ========================= */

// function performScroll(direction) {
//   if (direction === "down") {
//     window.scrollBy({ top: 400, behavior: "smooth" });
//     return "Scrolled down.";
//   }

//   if (direction === "up") {
//     window.scrollBy({ top: -400, behavior: "smooth" });
//     return "Scrolled up.";
//   }

//   return "Scroll direction unclear.";
// }

// /* =========================
//    MESSAGE LISTENER
// ========================= */

// chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {

//   if (req.type === "GET_PAGE_CONTEXT") {
//     sendResponse(getPageContext());
//   }

//   if (req.type === "PING") {
//     sendResponse({ status: "alive" });
//   }

//   /* ===== ACTION ENGINE ===== */

//   if (req.type === "PERFORM_ACTION") {

//     const { action, value } = req.payload;

//     let result = "";

//     if (action === "click") {
//       result = performClick(value);
//     }

//     if (action === "type") {
//       result = performType(value);
//     }

//     if (action === "scroll") {
//       result = performScroll(value);
//     }

//     sendResponse({ result });
//   }

// });


/* =========================
   HELPERS
========================= */

function cleanText(text) {
  return (text || "").toLowerCase().trim();
}

function isVisible(el) {
  const rect = el.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

/* =========================
   PAGE CONTEXT
========================= */

function getPageContext() {
  const title = document.title;
  const url = location.href;

  const headings = Array.from(
    document.querySelectorAll("h1, h2, h3")
  ).map(h => h.innerText.trim()).filter(Boolean).slice(0, 15);

  const buttons = Array.from(
    document.querySelectorAll("button, [role='button'], input[type='submit']")
  ).map(el => el.innerText || el.value || "").filter(Boolean).slice(0, 20);

  const inputs = Array.from(
    document.querySelectorAll("input, textarea")
  ).map(el => el.placeholder || el.name || el.id || "").slice(0, 20);

  return { title, url, headings, buttons, inputs };
}

/* =========================
   FIND ELEMENT
========================= */

function findElementByText(text) {
  text = cleanText(text);

  const elements = Array.from(
    document.querySelectorAll(
      "button, a, [role='button'], input[type='button'], input[type='submit']"
    )
  );

  let best = null;
  let bestScore = 0;

  for (let el of elements) {
    if (!isVisible(el)) continue;

    const label = cleanText(
      el.innerText ||
      el.value ||
      el.getAttribute("aria-label") ||
      ""
    );

    if (!label || label.length < 3) continue;

    let score = 0;

    if (label === text) score += 10;
    if (label.includes(text)) score += 6;

    const words = text.split(" ").filter(w => w.length > 2);

    let matchCount = 0;
    for (let word of words) {
      if (label.includes(word)) matchCount++;
    }

    score += matchCount * 2;

    if (matchCount === 0 && !label.includes(text)) continue;

    if (score > bestScore) {
      bestScore = score;
      best = el;
    }
  }

  return best;
}

/* =========================
   FIND INPUT FIELD
========================= */

function findBestInputField() {
  const inputs = Array.from(
    document.querySelectorAll("input, textarea")
  );

  for (let el of inputs) {
    const label = cleanText(
      el.placeholder ||
      el.name ||
      el.id ||
      ""
    );

    if (isVisible(el) && /search|find|query/.test(label)) {
      return el;
    }
  }

  return inputs.find(el => isVisible(el));
}

/* =========================
   ACTIONS
========================= */

function performClick(text) {
  const element = findElementByText(text);

  if (!element) return "Element not found.";

  element.scrollIntoView({ behavior: "smooth", block: "center" });
  element.click();

  return `Clicked "${text}".`;
}

/* =========================
   TYPE
========================= */

async function performType(text) {
  const input = findBestInputField();

  if (!input) return "Input field not found.";

  input.focus();
  input.value = text;

  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.dispatchEvent(new Event("change", { bubbles: true }));

  const label = cleanText(
    input.placeholder ||
    input.name ||
    input.id ||
    ""
  );

  if (/search|find|query/.test(label)) {
    input.dispatchEvent(new KeyboardEvent("keydown", {
      key: "Enter",
      bubbles: true
    }));
  }

  return `Typed "${text}".`;
}

/* =========================
   🔥 SCROLL (INSTANT - NO CONFIRMATION)
========================= */

function performScroll(direction) {
  const amount = window.innerHeight * 0.9;

  if (direction === "down") {
    window.scrollBy({ top: amount, behavior: "smooth" });
    return "Scrolled down instantly.";
  }

  if (direction === "up") {
    window.scrollBy({ top: -amount, behavior: "smooth" });
    return "Scrolled up instantly.";
  }

  return "Scroll direction unclear.";
}

/* =========================
   MESSAGE LISTENER
========================= */

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {

  if (req.type === "GET_PAGE_CONTEXT") {
    sendResponse(getPageContext());
    return;
  }

  if (req.type === "PING") {
    sendResponse({ status: "alive" });
    return;
  }

  if (req.type === "PERFORM_ACTION") {

    const { action, value } = req.payload;

    // 🔥 SCROLL → DIRECT EXECUTION (NO DELAY / CONFIRMATION)
    if (action === "scroll") {
      const result = performScroll(value);
      sendResponse({ result });
      return;
    }

    (async () => {
      let result = "";

      if (action === "click") {
        result = performClick(value);
      }

      if (action === "type") {
        result = await performType(value);
      }

      sendResponse({ result });
    })();

    return true;
  }

});