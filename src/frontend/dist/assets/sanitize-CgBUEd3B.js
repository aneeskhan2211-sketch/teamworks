const ALLOWED_TAGS = /* @__PURE__ */ new Set([
  "a",
  "b",
  "strong",
  "i",
  "em",
  "u",
  "s",
  "strike",
  "h1",
  "h2",
  "h3",
  "h4",
  "p",
  "br",
  "hr",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "code",
  "span",
  "div"
]);
const BLOCKED_TAGS = /* @__PURE__ */ new Set([
  "script",
  "style",
  "iframe",
  "object",
  "embed",
  "form",
  "input",
  "button",
  "select",
  "textarea",
  "link",
  "meta",
  "base",
  "frame",
  "frameset",
  "applet"
]);
function sanitizeNode(node) {
  if (node.nodeType === Node.TEXT_NODE) return true;
  if (node.nodeType !== Node.ELEMENT_NODE) return false;
  const el = node;
  const tag = el.tagName.toLowerCase();
  if (BLOCKED_TAGS.has(tag)) return false;
  if (!ALLOWED_TAGS.has(tag)) {
    const parent = el.parentNode;
    if (parent) {
      while (el.firstChild) {
        const child = el.firstChild;
        sanitizeNode(child);
        parent.insertBefore(child, el);
      }
    }
    return false;
  }
  const attrNames = Array.from(el.attributes).map((a) => a.name);
  for (const attr of attrNames) {
    if (attr.startsWith("on")) {
      el.removeAttribute(attr);
      continue;
    }
    if (attr === "href" || attr === "src" || attr === "action") {
      const val = (el.getAttribute(attr) ?? "").trim().toLowerCase();
      if (val.startsWith("javascript:") || val.startsWith("vbscript:") || val.startsWith("data:")) {
        el.removeAttribute(attr);
      }
      continue;
    }
    const SAFE_ATTRS = /* @__PURE__ */ new Set([
      "href",
      "src",
      "alt",
      "title",
      "class",
      "id",
      "target",
      "rel",
      "type",
      "name",
      "style"
    ]);
    if (!SAFE_ATTRS.has(attr)) {
      el.removeAttribute(attr);
    }
  }
  if (tag === "a") {
    el.setAttribute("rel", "noopener noreferrer");
  }
  const children = Array.from(el.childNodes);
  for (const child of children) {
    if (!sanitizeNode(child)) {
      el.removeChild(child);
    }
  }
  return true;
}
function sanitizeHtml(dirty) {
  if (!dirty) return "";
  try {
    const doc = new DOMParser().parseFromString(dirty, "text/html");
    const body = doc.body;
    const children = Array.from(body.childNodes);
    for (const child of children) {
      if (!sanitizeNode(child)) {
        body.removeChild(child);
      }
    }
    return body.innerHTML;
  } catch {
    return "";
  }
}
export {
  sanitizeHtml as s
};
