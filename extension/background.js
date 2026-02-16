chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.action !== "ASK_VOCALNAV") return;

  const { question, pageContext, mode } = req;

  fetch("http://localhost:3001", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userQuestion: question,
      pageContext,
      mode
    })
  })
    .then((res) => res.json())
    .then((data) => sendResponse({ reply: data.reply }))
    .catch(() =>
      sendResponse({ reply: "Backend not responding." })
    );

  return true; // async
});