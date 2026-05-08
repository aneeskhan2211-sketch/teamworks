/**
 * Lightweight HTML sanitizer — strips dangerous tags/attributes
 * without requiring an external dependency.
 *
 * Allowed tags: a, b, strong, i, em, u, s, h1, h2, h3, h4, p, br, hr,
 *               ul, ol, li, blockquote, pre, code, span, div
 * Stripped entirely: script, style, iframe, object, embed, form, input, …
 * Stripped attributes: on*, href="javascript:*", src="data:*"
 */

const ALLOWED_TAGS = new Set([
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
  "div",
]);

const BLOCKED_TAGS = new Set([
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
  "applet",
]);

/**
 * Recursively sanitize a DOM node in-place.
 * Returns false if the node should be removed from the tree.
 */
function sanitizeNode(node: Node): boolean {
  if (node.nodeType === Node.TEXT_NODE) return true;
  if (node.nodeType !== Node.ELEMENT_NODE) return false;

  const el = node as Element;
  const tag = el.tagName.toLowerCase();

  // Remove blocked tags entirely (including their children)
  if (BLOCKED_TAGS.has(tag)) return false;

  // Remove unknown tags — keep their text content by replacing with a span
  if (!ALLOWED_TAGS.has(tag)) {
    // We remove the element but keep its children
    const parent = el.parentNode;
    if (parent) {
      while (el.firstChild) {
        const child = el.firstChild;
        // recurse on children before moving them
        sanitizeNode(child);
        parent.insertBefore(child, el);
      }
    }
    return false;
  }

  // Strip dangerous attributes
  const attrNames = Array.from(el.attributes).map((a) => a.name);
  for (const attr of attrNames) {
    if (attr.startsWith("on")) {
      el.removeAttribute(attr);
      continue;
    }
    if (attr === "href" || attr === "src" || attr === "action") {
      const val = (el.getAttribute(attr) ?? "").trim().toLowerCase();
      if (
        val.startsWith("javascript:") ||
        val.startsWith("vbscript:") ||
        val.startsWith("data:")
      ) {
        el.removeAttribute(attr);
      }
      continue;
    }
    // Strip all other attributes except safe ones
    const SAFE_ATTRS = new Set([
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
      "style",
    ]);
    if (!SAFE_ATTRS.has(attr)) {
      el.removeAttribute(attr);
    }
  }

  // Force rel="noopener noreferrer" on links
  if (tag === "a") {
    el.setAttribute("rel", "noopener noreferrer");
  }

  // Recurse into children
  const children = Array.from(el.childNodes);
  for (const child of children) {
    if (!sanitizeNode(child)) {
      el.removeChild(child);
    }
  }

  return true;
}

/**
 * Sanitize an HTML string and return a safe HTML string.
 * Uses the browser's DOMParser so it never executes scripts.
 */
export function sanitizeHtml(dirty: string): string {
  if (!dirty) return "";
  try {
    const doc = new DOMParser().parseFromString(dirty, "text/html");
    const body = doc.body;

    // Remove blocked elements
    const children = Array.from(body.childNodes);
    for (const child of children) {
      if (!sanitizeNode(child)) {
        body.removeChild(child);
      }
    }

    return body.innerHTML;
  } catch {
    // If parsing fails, return empty string — never return unsanitized content
    return "";
  }
}
