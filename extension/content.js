// function getPageContext() {
//   const title = document.title || "";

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
//     .filter(text => text.length > 2)
//     .slice(0, 10);

//   return {
//     title,
//     url: location.href,
//     headings,
//     buttons
//   };
// }

// chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
//   if (req.action !== "GET_PAGE_CONTEXT") return;

//   try {
//     const context = getPageContext();
//     sendResponse(context);
//   } catch (err) {
//     sendResponse(null);
//   }
// });


function getPageContext() {
  const title = document.title;
  const url = location.href;

  const headings = Array.from(
    document.querySelectorAll("h1, h2, h3")
  )
    .map(h => h.innerText.trim())
    .filter(Boolean)
    .slice(0, 10);

  const buttons = Array.from(
    document.querySelectorAll("button, a")
  )
    .map(el => {
      const text = el.innerText.trim();
      if (!text || text.length < 2) return null;

      return {
        text,
        href: el.tagName === "A" ? el.href : null,
        isExternal:
          el.tagName === "A" &&
          el.href &&
          !el.href.startsWith(location.origin),
      };
    })
    .filter(Boolean)
    .slice(0, 12);

  return {
    title,
    url,
    headings,
    buttons
  };
}

chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.action === "GET_PAGE_CONTEXT") {
    sendResponse(getPageContext());
  }
});
