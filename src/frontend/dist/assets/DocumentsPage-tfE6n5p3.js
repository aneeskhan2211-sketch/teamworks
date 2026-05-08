import { c as createLucideIcon, r as reactExports, h as useEffectiveRole, u as useBackend, d as useWorkspace, k as useIsMobile, l as useToast, j as jsxRuntimeExports, D as DOCUMENT_TEMPLATE_ACCENT, x as DOCUMENT_TEMPLATE_FALLBACK, M as MessageSquare, B as Button, X, o as Plus, R as ReadOnlyBanner, E as EmptyState, F as FileText, t as toastMessage, v as loadConfig, H as HttpAgent, w as StorageClient } from "./index-DOQ1pHde.js";
import { B as Badge } from "./badge-mX51qVH5.js";
import { F as FilterTabs } from "./FilterTabs-Dm4zInCJ.js";
import { A as ArrowLeft, S as SaveIndicator } from "./SaveIndicator-B0BtVXHy.js";
import { P as Paperclip, F as File, a as getMimeIcon, f as formatBytes, g as getAuthorColor } from "./colors-C9aA0QOq.js";
import { s as sanitizeHtml } from "./sanitize-CgBUEd3B.js";
import { g as getInitials } from "./text-B-_b0Spy.js";
import { B as Bold, I as Italic, L as List, a as ListOrdered, C as Clock } from "./list-BT8pWyoR.js";
import { C as Check } from "./check-B-Ahkoux.js";
import { T as Trash2 } from "./trash-2-db0hXM_t.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
];
const Globe = createLucideIcon("globe", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71", key: "1cjeqo" }],
  ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71", key: "19qd67" }]
];
const Link = createLucideIcon("link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }]
];
const RotateCcw = createLucideIcon("rotate-ccw", __iconNode);
const INITIAL_DOCS = [
  {
    id: "doc-1",
    projectId: "",
    title: "Product Requirements Document",
    template: "Proposal",
    tags: ["product", "roadmap"],
    updatedAt: "2 hours ago",
    updatedAtISO: "2026-04-05T08:00:00Z",
    authorName: "You",
    shared: true,
    wordCount: 1240,
    attachments: [],
    content: "<h1>Product Requirements Document</h1><p>This document outlines the core requirements for the TeamWorks platform Q2 launch.</p><h2>Overview</h2><p>TeamWorks is a privacy-first, seven-app workspace suite built on the Internet Computer blockchain.</p><h2>Goals</h2><ul><li>Launch all 7 core apps by April 30</li><li>Onboard 50 beta teams</li><li>Achieve &lt;2s page load times</li></ul>"
  },
  {
    id: "doc-2",
    projectId: "",
    title: "Q2 Engineering Sprint Plan",
    template: "Report",
    tags: ["engineering", "planning"],
    updatedAt: "Yesterday",
    updatedAtISO: "2026-04-04T14:00:00Z",
    authorName: "You",
    shared: false,
    wordCount: 580,
    attachments: [],
    content: "<h1>Q2 Engineering Sprint Plan</h1><p>Sprint 12 covers April 1–14, 2026. Focus areas: authentication, kanban improvements, and document editing.</p><h2>Sprint Goals</h2><ul><li>Complete Internet Identity integration</li><li>Ship inline document editor</li><li>Implement drag-and-drop for Tasks</li></ul>"
  },
  {
    id: "doc-3",
    projectId: "",
    title: "Design Review — April 2026",
    template: "Meeting Notes",
    tags: ["design", "meetings"],
    updatedAt: "2 days ago",
    updatedAtISO: "2026-04-03T10:00:00Z",
    authorName: "You",
    shared: false,
    wordCount: 320,
    attachments: [],
    content: "<h1>Design Review Notes — April 2026</h1><p>Attendees: Sam Rivera, Maya Patel, Jordan Lee</p><h2>Discussion Points</h2><ul><li>Sidebar alignment fixes approved</li><li>Hero section collage design approved — ship it</li><li>Color system tokens finalized in OKLCH</li></ul><h2>Action Items</h2><ul><li>Sam: update component library by EOW</li><li>Jordan: review hero section PR</li></ul>"
  }
];
const TEMPLATE_ACCENT = DOCUMENT_TEMPLATE_ACCENT;
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_ATTACHMENTS = 5;
function countWords(html) {
  const text = html.replace(/<[^>]*>/g, " ");
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}
function backendCommentToView(c) {
  return { id: c.id, author: c.author, text: c.text, timestamp: c.timestamp };
}
function backendVersionToView(v) {
  return {
    id: v.id,
    timestamp: v.timestamp,
    wordCount: Number(v.wordCount),
    content: v.content,
    title: v.title
  };
}
function filterDocs(docs, filter, search) {
  const now = /* @__PURE__ */ new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1e3);
  let filtered = docs;
  switch (filter) {
    case "Recent":
      filtered = docs.filter((d) => new Date(d.updatedAtISO) >= sevenDaysAgo);
      break;
    case "Shared":
      filtered = docs.filter((d) => d.projectId !== "");
      break;
    case "Meeting Notes":
      filtered = docs.filter((d) => d.template === "Meeting Notes");
      break;
    case "Proposals":
      filtered = docs.filter((d) => d.template === "Proposal");
      break;
    case "Reports":
      filtered = docs.filter((d) => d.template === "Report");
      break;
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter((d) => d.title.toLowerCase().includes(q));
  }
  return filtered;
}
function DocumentEditorSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-12 py-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-2/3 rounded-lg bg-muted animate-pulse mb-6" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [100, 90, 80, 70, 85, 60, 75].map((w) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "h-3.5 rounded bg-muted animate-pulse",
        style: { width: `${w}%` }
      },
      w
    )) })
  ] });
}
function DocumentsPage() {
  const { canEdit } = useEffectiveRole();
  const { backend: actor, isFetching } = useBackend();
  const { activeProjectId } = useWorkspace();
  const isMobile = useIsMobile();
  const toast = useToast();
  const [filter, setFilter] = reactExports.useState("All");
  const [docs, setDocs] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [view, setView] = reactExports.useState("list");
  const [activeDoc, setActiveDoc] = reactExports.useState(null);
  const [editorReady, setEditorReady] = reactExports.useState(false);
  const editorRef = reactExports.useRef(null);
  const titleInputRef = reactExports.useRef(null);
  const syncedDocIdRef = reactExports.useRef(null);
  const focusNewDocRef = reactExports.useRef(false);
  const saveTimerRef = reactExports.useRef(null);
  const fileInputRef = reactExports.useRef(null);
  const [sidePanel, setSidePanel] = reactExports.useState("none");
  const [comments, setComments] = reactExports.useState([]);
  const [commentDraft, setCommentDraft] = reactExports.useState("");
  const [versions, setVersions] = reactExports.useState([]);
  const [previewVersion, setPreviewVersion] = reactExports.useState(
    null
  );
  const [saveStatus, setSaveStatus] = reactExports.useState("idle");
  const [attachments, setAttachments] = reactExports.useState([]);
  const [uploadingFiles, setUploadingFiles] = reactExports.useState([]);
  const [attachmentError, setAttachmentError] = reactExports.useState(null);
  const [linkInputOpen, setLinkInputOpen] = reactExports.useState(false);
  const [linkInputValue, setLinkInputValue] = reactExports.useState("");
  const linkInputRef = reactExports.useRef(null);
  const [visibleCount, setVisibleCount] = reactExports.useState(25);
  const filters = [
    "All",
    "Recent",
    "Meeting Notes",
    "Proposals",
    "Reports",
    "Shared"
  ];
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const result = await actor.getDocuments();
        if (!cancelled) {
          const enriched = result.map((d) => {
            const dExt = d;
            return {
              ...d,
              template: d.template ?? "General",
              tags: d.tags ?? [],
              updatedAtISO: d.updatedAt,
              shared: d.shared ?? false,
              wordCount: countWords(d.content),
              attachments: dExt.attachments ?? []
            };
          });
          setDocs(enriched.length > 0 ? enriched : INITIAL_DOCS);
          setIsLoading(false);
        }
      } catch (err) {
        toast.error(toastMessage(err, "load documents"), {
          category: "polling-documents"
        });
        if (!cancelled) {
          setDocs(INITIAL_DOCS);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  const loadDocComments = async (docId) => {
    if (!actor) return;
    try {
      const result = await actor.getDocComments(docId);
      setComments(result.map(backendCommentToView));
    } catch (err) {
      toast.error(toastMessage(err, "load comments"));
      setComments([]);
    }
  };
  const loadDocVersions = async (docId) => {
    if (!actor) return;
    try {
      const result = await actor.getDocVersions(docId);
      setVersions(result.map(backendVersionToView));
    } catch (err) {
      toast.error(toastMessage(err, "load version history"));
      setVersions([]);
    }
  };
  const openDoc = (doc) => {
    setActiveDoc(doc);
    setAttachments(doc.attachments ?? []);
    setUploadingFiles([]);
    setAttachmentError(null);
    setEditorReady(false);
    setView("editor");
    setLinkInputOpen(false);
    setLinkInputValue("");
    setSidePanel("none");
    setComments([]);
    setVersions([]);
    setPreviewVersion(null);
    loadDocComments(doc.id);
    loadDocVersions(doc.id);
    setTimeout(() => setEditorReady(true), 50);
  };
  const createDoc = async () => {
    if (!canEdit || !actor) return;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const newDoc = {
      id: `doc-${Date.now()}`,
      projectId: activeProjectId ?? "",
      title: "Untitled Document",
      content: "",
      template: "General",
      tags: [],
      updatedAt: now,
      updatedAtISO: now,
      authorName: "You",
      shared: false,
      wordCount: 0,
      attachments: []
    };
    setDocs((prev) => [newDoc, ...prev]);
    focusNewDocRef.current = true;
    openDoc(newDoc);
    setSaveStatus("saving");
    try {
      await actor.createDocument({
        id: newDoc.id,
        projectId: newDoc.projectId,
        title: newDoc.title,
        content: newDoc.content,
        authorName: newDoc.authorName,
        updatedAt: newDoc.updatedAt,
        attachments: []
      });
      setSaveStatus("saved");
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      saveTimerRef.current = setTimeout(() => setSaveStatus("idle"), 2e3);
    } catch (err) {
      toast.error(toastMessage(err, "create document"));
      setSaveStatus("idle");
    }
  };
  const saveVersionSnapshot = async () => {
    var _a;
    if (!activeDoc || !canEdit || !actor) return;
    const content = ((_a = editorRef.current) == null ? void 0 : _a.innerHTML) ?? activeDoc.content;
    const wc = countWords(content);
    try {
      const result = await actor.saveDocVersion(
        activeDoc.id,
        content,
        activeDoc.title,
        BigInt(wc)
      );
      if (result.__kind__ === "ok") {
        setVersions(
          (prev) => [backendVersionToView(result.ok), ...prev].slice(0, 10)
        );
      }
    } catch (err) {
      toast.error(toastMessage(err, "save version snapshot"));
    }
  };
  const goBack = async () => {
    await saveVersionSnapshot();
    if (activeDoc && actor) {
      setSaveStatus("saving");
      try {
        await actor.updateDocument({
          id: activeDoc.id,
          projectId: activeDoc.projectId,
          title: activeDoc.title,
          content: activeDoc.content,
          authorName: activeDoc.authorName,
          updatedAt: activeDoc.updatedAt,
          attachments: []
        });
        setSaveStatus("saved");
        if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => setSaveStatus("idle"), 2e3);
      } catch (err) {
        toast.error(toastMessage(err, "save document"));
        setSaveStatus("idle");
      }
    }
    setView("list");
    setActiveDoc(null);
    syncedDocIdRef.current = null;
    setLinkInputOpen(false);
    setLinkInputValue("");
    setSidePanel("none");
    setPreviewVersion(null);
    setUploadingFiles([]);
    setAttachmentError(null);
    setEditorReady(false);
  };
  const updateTitle = (title) => {
    if (!activeDoc || !canEdit) return;
    setActiveDoc((prev) => prev ? { ...prev, title } : null);
    setDocs(
      (prev) => prev.map((d) => d.id === activeDoc.id ? { ...d, title } : d)
    );
  };
  function wrapSelection(tagName) {
    if (!canEdit || !editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    let ancestor = range.commonAncestorContainer;
    while (ancestor && ancestor !== editorRef.current) {
      if (ancestor.nodeType === Node.ELEMENT_NODE && ancestor.tagName.toLowerCase() === tagName.toLowerCase()) {
        const parent = ancestor.parentNode;
        if (parent) {
          while (ancestor.firstChild) {
            parent.insertBefore(ancestor.firstChild, ancestor);
          }
          parent.removeChild(ancestor);
        }
        editorRef.current.focus();
        handleEditorInput();
        return;
      }
      ancestor = ancestor.parentNode;
    }
    const wrapper = document.createElement(tagName);
    try {
      range.surroundContents(wrapper);
    } catch {
      const fragment = range.extractContents();
      wrapper.appendChild(fragment);
      range.insertNode(wrapper);
    }
    const newRange = document.createRange();
    newRange.setStartAfter(wrapper);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);
    editorRef.current.focus();
    handleEditorInput();
  }
  function formatBlock(newTagName) {
    if (!canEdit || !editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const blockTags = /* @__PURE__ */ new Set([
      "p",
      "div",
      "h1",
      "h2",
      "h3",
      "h4",
      "h5",
      "h6",
      "li",
      "blockquote",
      "pre"
    ]);
    let node = range.startContainer;
    while (node && node !== editorRef.current) {
      if (node.nodeType === Node.ELEMENT_NODE && blockTags.has(node.tagName.toLowerCase())) {
        const el = node;
        const replacement = document.createElement(newTagName);
        replacement.innerHTML = el.innerHTML;
        el.replaceWith(replacement);
        const newRange = document.createRange();
        newRange.selectNodeContents(replacement);
        newRange.collapse(false);
        sel.removeAllRanges();
        sel.addRange(newRange);
        editorRef.current.focus();
        handleEditorInput();
        return;
      }
      node = node.parentNode;
    }
    const wrapper = document.createElement(newTagName);
    try {
      range.surroundContents(wrapper);
    } catch {
      const fragment = range.extractContents();
      wrapper.appendChild(fragment);
      range.insertNode(wrapper);
    }
    editorRef.current.focus();
    handleEditorInput();
  }
  function toggleList(listTag) {
    if (!canEdit || !editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    let ancestor = range.commonAncestorContainer;
    while (ancestor && ancestor !== editorRef.current) {
      if (ancestor.nodeType === Node.ELEMENT_NODE && ancestor.tagName.toLowerCase() === listTag) {
        const list2 = ancestor;
        const fragment = document.createDocumentFragment();
        for (const li of Array.from(list2.querySelectorAll("li"))) {
          const p = document.createElement("p");
          p.innerHTML = li.innerHTML;
          fragment.appendChild(p);
        }
        list2.replaceWith(fragment);
        editorRef.current.focus();
        handleEditorInput();
        return;
      }
      ancestor = ancestor.parentNode;
    }
    const selectedText = range.toString();
    const lines = selectedText.split("\n").filter((l) => l.trim());
    const list = document.createElement(listTag);
    if (lines.length > 1) {
      for (const line of lines) {
        const li = document.createElement("li");
        li.textContent = line.trim();
        list.appendChild(li);
      }
    } else {
      const li = document.createElement("li");
      try {
        const fragment = range.extractContents();
        li.appendChild(fragment);
      } catch {
        li.textContent = selectedText;
      }
      list.appendChild(li);
    }
    range.insertNode(list);
    editorRef.current.focus();
    handleEditorInput();
  }
  function insertLink(href) {
    if (!canEdit || !editorRef.current) return;
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const a = document.createElement("a");
    a.href = href;
    a.rel = "noopener noreferrer";
    const selectedText = range.toString();
    if (selectedText) {
      try {
        range.surroundContents(a);
      } catch {
        const fragment = range.extractContents();
        a.appendChild(fragment);
        range.insertNode(a);
      }
    } else {
      a.textContent = href;
      range.insertNode(a);
    }
    const newRange = document.createRange();
    newRange.setStartAfter(a);
    newRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(newRange);
    editorRef.current.focus();
    handleEditorInput();
  }
  const handleLinkButtonClick = () => {
    var _a;
    if (linkInputOpen) {
      setLinkInputOpen(false);
      setLinkInputValue("");
      (_a = editorRef.current) == null ? void 0 : _a.focus();
    } else {
      setLinkInputOpen(true);
      setLinkInputValue("");
      setTimeout(() => {
        var _a2;
        return (_a2 = linkInputRef.current) == null ? void 0 : _a2.focus();
      }, 50);
    }
  };
  const applyLink = () => {
    const url = linkInputValue.trim();
    if (!url) {
      setLinkInputOpen(false);
      return;
    }
    const href = url.startsWith("http") ? url : `https://${url}`;
    insertLink(href);
    setLinkInputOpen(false);
    setLinkInputValue("");
  };
  const togglePanel = (panel) => {
    const next = sidePanel === panel ? "none" : panel;
    setSidePanel(next);
    setPreviewVersion(null);
    if (next === "comments" && activeDoc) loadDocComments(activeDoc.id);
    if (next === "versions" && activeDoc) loadDocVersions(activeDoc.id);
  };
  const addComment = async () => {
    if (!commentDraft.trim() || !activeDoc || !actor) return;
    const text = commentDraft.trim();
    setCommentDraft("");
    try {
      const result = await actor.addDocComment(activeDoc.id, "You", text);
      if (result.__kind__ === "ok") {
        setComments((prev) => [...prev, backendCommentToView(result.ok)]);
      }
    } catch (err) {
      toast.error(toastMessage(err, "add comment"));
    }
  };
  const deleteComment = async (id) => {
    if (!actor) return;
    setComments((prev) => prev.filter((c) => c.id !== id));
    try {
      await actor.deleteDocComment(id);
    } catch (err) {
      toast.error(toastMessage(err, "delete comment"));
      if (activeDoc) loadDocComments(activeDoc.id);
    }
  };
  const restoreVersion = async (v) => {
    if (!activeDoc || !canEdit || !editorRef.current || !actor) return;
    try {
      const result = await actor.restoreDocVersion(v.id);
      if (result.__kind__ === "ok") {
        const restored = result.ok;
        editorRef.current.innerHTML = restored.content;
        const now = (/* @__PURE__ */ new Date()).toISOString();
        const wc = Number(restored.wordCount);
        setActiveDoc(
          (prev) => prev ? {
            ...prev,
            content: restored.content,
            wordCount: wc,
            updatedAt: now,
            updatedAtISO: now
          } : null
        );
        setDocs(
          (prev) => prev.map(
            (d) => d.id === activeDoc.id ? {
              ...d,
              content: restored.content,
              wordCount: wc,
              updatedAt: now,
              updatedAtISO: now
            } : d
          )
        );
        setPreviewVersion(null);
        setSidePanel("none");
      }
    } catch (err) {
      toast.error(toastMessage(err, "restore version"));
    }
  };
  const handleAttachClick = () => {
    var _a;
    if (!canEdit) return;
    setAttachmentError(null);
    (_a = fileInputRef.current) == null ? void 0 : _a.click();
  };
  const handleFileSelected = async (e) => {
    var _a, _b;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (!file || !activeDoc || !actor) return;
    if (file.size > MAX_FILE_SIZE) {
      setAttachmentError(
        `File too large — maximum is 10 MB (this file is ${formatBytes(file.size)})`
      );
      return;
    }
    if (attachments.length >= MAX_ATTACHMENTS) {
      setAttachmentError(`Maximum ${MAX_ATTACHMENTS} attachments per document`);
      return;
    }
    setAttachmentError(null);
    const uploadId = `upload-${Date.now()}`;
    setUploadingFiles((prev) => [
      ...prev,
      { id: uploadId, filename: file.name, progress: 0 }
    ]);
    try {
      const config = await loadConfig();
      const agent = new HttpAgent({ host: config.backend_host });
      if ((_b = config.backend_host) == null ? void 0 : _b.includes("localhost")) {
        await agent.fetchRootKey().catch(() => null);
      }
      const storageClient = new StorageClient(
        config.bucket_name,
        config.storage_gateway_url,
        config.backend_canister_id,
        config.project_id,
        agent
      );
      const fileBytes = new Uint8Array(await file.arrayBuffer());
      const { hash } = await storageClient.putFile(fileBytes, (pct) => {
        setUploadingFiles(
          (prev) => prev.map((u) => u.id === uploadId ? { ...u, progress: pct } : u)
        );
      });
      const attachmentId = `att-${Date.now()}`;
      const newAttachment = {
        id: attachmentId,
        filename: file.name,
        hash,
        size: file.size,
        mimeType: file.type || "application/octet-stream",
        uploadedAt: Date.now()
      };
      const backendAttachment = {
        id: newAttachment.id,
        filename: newAttachment.filename,
        hash: newAttachment.hash,
        size: BigInt(newAttachment.size),
        mimeType: newAttachment.mimeType,
        uploadedAt: BigInt(newAttachment.uploadedAt)
      };
      const result = await (actor == null ? void 0 : actor.addDocumentAttachment(activeDoc.id, backendAttachment));
      if (!result || result.__kind__ === "err") {
        setAttachmentError("Failed to save attachment. Please try again.");
      } else {
        setAttachments((prev) => [...prev, newAttachment]);
        setDocs(
          (prevDocs) => prevDocs.map(
            (d) => d.id === activeDoc.id ? { ...d, attachments: [...d.attachments ?? [], newAttachment] } : d
          )
        );
      }
    } catch (_err) {
      toast.error("Upload failed — please try again.");
      setAttachmentError("Upload failed. Please try again.");
    } finally {
      setUploadingFiles((prev) => prev.filter((u) => u.id !== uploadId));
    }
  };
  const handleDeleteAttachment = async (attachmentId) => {
    var _a;
    if (!activeDoc || !actor) return;
    setAttachments((prev) => prev.filter((a) => a.id !== attachmentId));
    setDocs(
      (prevDocs) => prevDocs.map(
        (d) => d.id === activeDoc.id ? {
          ...d,
          attachments: (d.attachments ?? []).filter(
            (a) => a.id !== attachmentId
          )
        } : d
      )
    );
    try {
      const result = await actor.removeDocumentAttachment(
        activeDoc.id,
        attachmentId
      );
      if (result.__kind__ === "err") {
        setAttachments(
          ((_a = docs.find((d) => d.id === activeDoc.id)) == null ? void 0 : _a.attachments) ?? []
        );
      }
    } catch (err) {
      toast.error(toastMessage(err, "remove attachment"));
    }
  };
  const getDownloadUrl = (hash) => {
    return "#";
  };
  reactExports.useEffect(() => {
    var _a, _b;
    if (view === "editor" && editorRef.current && activeDoc) {
      if (syncedDocIdRef.current !== activeDoc.id) {
        editorRef.current.innerHTML = activeDoc.content;
        syncedDocIdRef.current = activeDoc.id;
        if (focusNewDocRef.current) {
          focusNewDocRef.current = false;
          (_a = titleInputRef.current) == null ? void 0 : _a.focus();
          (_b = titleInputRef.current) == null ? void 0 : _b.select();
        }
      }
    }
  });
  const handleEditorInput = () => {
    if (!activeDoc || !canEdit || !editorRef.current) return;
    const content = editorRef.current.innerHTML;
    const wordCount = countWords(content);
    const docId = activeDoc.id;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    setActiveDoc(
      (prev) => prev ? { ...prev, content, wordCount, updatedAt: now, updatedAtISO: now } : null
    );
    setDocs(
      (prev) => prev.map(
        (d) => d.id === docId ? { ...d, content, wordCount, updatedAt: now, updatedAtISO: now } : d
      )
    );
  };
  const displayedDocs = filterDocs(docs, filter, "");
  const visibleDocs = displayedDocs.slice(0, visibleCount);
  const atAttachmentLimit = attachments.length >= MAX_ATTACHMENTS;
  const hasAttachmentActivity = attachments.length > 0 || uploadingFiles.length > 0 || attachmentError !== null;
  if (view === "editor" && activeDoc) {
    const panelOpen = sidePanel !== "none";
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "h-full flex flex-row bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          ref: fileInputRef,
          type: "file",
          className: "hidden",
          onChange: handleFileSelected,
          accept: "*/*",
          "aria-label": "Attach file"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-5 py-3 border-b border-border flex-shrink-0 bg-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: goBack,
              className: "flex items-center gap-1.5 text-[12px] text-muted-foreground hover:text-foreground transition-colors duration-150",
              "data-ocid": "documents.back.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
                "Documents"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "/" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted-foreground truncate max-w-[240px]", children: activeDoc.title || "Untitled Document" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "ml-auto flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "text-[10px] px-2 py-0.5 border-0",
                style: {
                  background: `${TEMPLATE_ACCENT[activeDoc.template] ?? DOCUMENT_TEMPLATE_FALLBACK}1a`,
                  color: TEMPLATE_ACCENT[activeDoc.template] ?? DOCUMENT_TEMPLATE_FALLBACK
                },
                children: activeDoc.template
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SaveIndicator, { status: saveStatus }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
              activeDoc.wordCount,
              " words"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => togglePanel("comments"),
                className: `w-8 h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${sidePanel === "comments" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`,
                title: "Comments",
                "aria-label": "Toggle comments panel",
                "aria-expanded": sidePanel === "comments",
                "data-ocid": "documents.comments.toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 14 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => togglePanel("versions"),
                className: `w-8 h-8 flex items-center justify-center rounded-md transition-colors duration-150 ${sidePanel === "versions" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`,
                title: "Version history",
                "aria-label": "Toggle version history panel",
                "aria-expanded": sidePanel === "versions",
                "data-ocid": "documents.versions.toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(History, { size: 14 })
              }
            ),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "h-8 px-3 text-[12px] rounded-md bg-primary text-primary-foreground hover:bg-primary/90",
                "data-ocid": "documents.save.button",
                onClick: goBack,
                children: "Done"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto bg-background", children: !editorReady ? /* @__PURE__ */ jsxRuntimeExports.jsx(DocumentEditorSkeleton, {}) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-12 py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              ref: titleInputRef,
              value: activeDoc.title,
              onChange: (e) => updateTitle(e.target.value),
              readOnly: !canEdit,
              placeholder: "Untitled Document",
              className: "w-full text-2xl font-bold text-foreground bg-transparent outline-none mb-4 placeholder:text-muted-foreground/40 focus-visible:ring-0",
              "data-ocid": "documents.title.input"
            }
          ),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mb-0 pb-2 border-b border-border",
              "data-ocid": "documents.toolbar.panel",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5", children: [
                  [
                    {
                      fn: () => wrapSelection("strong"),
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Bold, { size: 14 }),
                      title: "Bold"
                    },
                    {
                      fn: () => wrapSelection("em"),
                      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Italic, { size: 14 }),
                      title: "Italic"
                    }
                  ].map(({ fn, icon, title }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (e) => {
                        e.preventDefault();
                        fn();
                      },
                      className: "w-8 h-8 flex items-center justify-center rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary",
                      title,
                      "aria-label": title,
                      children: icon
                    },
                    title
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-border mx-1" }),
                  [
                    {
                      fn: () => formatBlock("h1"),
                      label: "H1",
                      title: "Heading 1"
                    },
                    {
                      fn: () => formatBlock("h2"),
                      label: "H2",
                      title: "Heading 2"
                    }
                  ].map(({ fn, label, title }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (e) => {
                        e.preventDefault();
                        fn();
                      },
                      className: "w-8 h-8 flex items-center justify-center rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors duration-150 text-[12px] font-semibold focus-visible:ring-2 focus-visible:ring-primary",
                      title,
                      "aria-label": title,
                      children: label
                    },
                    label
                  )),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-5 bg-border mx-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (e) => {
                        e.preventDefault();
                        toggleList("ul");
                      },
                      className: "w-8 h-8 flex items-center justify-center rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary",
                      title: "Bullet List",
                      "aria-label": "Bullet List",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (e) => {
                        e.preventDefault();
                        toggleList("ol");
                      },
                      className: "w-8 h-8 flex items-center justify-center rounded hover:bg-accent text-muted-foreground hover:text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary",
                      title: "Numbered List",
                      "aria-label": "Numbered List",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(ListOrdered, { size: 14 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onMouseDown: (e) => e.preventDefault(),
                      onClick: handleLinkButtonClick,
                      className: `w-8 h-8 flex items-center justify-center rounded transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary ${linkInputOpen ? "bg-primary/10 text-primary" : "hover:bg-accent text-muted-foreground hover:text-foreground"}`,
                      title: "Insert Link",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { size: 14 })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      height: "40px",
                      overflow: "hidden",
                      opacity: linkInputOpen ? 1 : 0,
                      pointerEvents: linkInputOpen ? "auto" : "none",
                      visibility: linkInputOpen ? "visible" : "hidden",
                      transition: "opacity 0.15s ease"
                    },
                    className: "flex items-center gap-2 mt-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          ref: linkInputRef,
                          type: "url",
                          value: linkInputValue,
                          onChange: (e) => setLinkInputValue(e.target.value),
                          onKeyDown: (e) => {
                            var _a;
                            if (e.key === "Enter") {
                              e.preventDefault();
                              applyLink();
                            } else if (e.key === "Escape") {
                              setLinkInputOpen(false);
                              setLinkInputValue("");
                              (_a = editorRef.current) == null ? void 0 : _a.focus();
                            }
                          },
                          placeholder: "Enter URL (e.g. https://example.com)",
                          className: "flex-1 h-8 px-2.5 rounded-md border border-input text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-primary bg-background text-foreground",
                          "data-ocid": "documents.link.input"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: applyLink,
                          className: "w-8 h-8 rounded-md flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-150 flex-shrink-0",
                          title: "Apply link",
                          "data-ocid": "documents.link.confirm_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => {
                            setLinkInputOpen(false);
                            setLinkInputValue("");
                          },
                          className: "w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent transition-colors duration-150 flex-shrink-0",
                          title: "Cancel",
                          "data-ocid": "documents.link.cancel_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
                  [data-editor]:empty:before { content: attr(data-placeholder); color: var(--muted-foreground); opacity: 0.5; }
                  [data-editor] h1 { font-size: 1.5rem; font-weight: 700; margin-bottom: 0.75rem; color: var(--foreground); }
                  [data-editor] h2 { font-size: 1.125rem; font-weight: 600; margin-bottom: 0.5rem; margin-top: 1rem; color: var(--foreground); }
                  [data-editor] p { margin-bottom: 0.75rem; }
                  [data-editor] ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 0.75rem; }
                  [data-editor] ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 0.75rem; }
                  [data-editor] li { margin-bottom: 0.25rem; }
                  [data-editor] a { color: var(--primary); text-decoration: underline; }
                ` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              ref: editorRef,
              contentEditable: canEdit,
              suppressContentEditableWarning: true,
              "data-editor": true,
              "data-placeholder": "Start writing\\u2026",
              onInput: handleEditorInput,
              className: "text-base text-foreground leading-relaxed outline-none min-h-[400px] mt-4",
              "data-ocid": "documents.editor.editor"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "mt-6 border-t border-border pt-5",
              "data-ocid": "documents.attachments.section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 13, className: "text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[12px] font-semibold text-foreground", children: [
                      "Attachments",
                      attachments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-muted-foreground font-normal", children: [
                        "(",
                        attachments.length,
                        "/",
                        MAX_ATTACHMENTS,
                        ")"
                      ] })
                    ] })
                  ] }),
                  canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: handleAttachClick,
                      disabled: atAttachmentLimit,
                      className: "flex items-center gap-1.5 text-[11px] text-primary hover:text-primary/70 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150",
                      title: atAttachmentLimit ? `Maximum ${MAX_ATTACHMENTS} attachments reached` : "Attach a file",
                      "data-ocid": "documents.attachments.add_button",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                        "Attach file"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    style: {
                      minHeight: "20px",
                      opacity: attachmentError ? 1 : 0,
                      transition: "opacity 0.15s ease"
                    },
                    className: "mb-2",
                    children: attachmentError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-[11px] text-destructive",
                        "data-ocid": "documents.attachments.error",
                        children: attachmentError
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    style: {
                      opacity: hasAttachmentActivity ? 1 : 0,
                      transition: "opacity 0.2s ease"
                    },
                    className: "space-y-1.5",
                    "aria-live": "polite",
                    children: [
                      uploadingFiles.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/5 border border-primary/20",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              File,
                              {
                                size: 14,
                                className: "text-primary flex-shrink-0"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-foreground truncate min-w-0 flex-1", children: u.filename }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-primary flex-shrink-0 w-10 text-right", children: u.progress < 100 ? `${u.progress}%` : "Saving…" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-1 bg-muted rounded-full flex-shrink-0 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "h-full bg-primary rounded-full transition-[width] duration-150 ease",
                                style: { width: `${u.progress}%` }
                              }
                            ) })
                          ]
                        },
                        u.id
                      )),
                      attachments.map((att) => {
                        const Icon = getMimeIcon(att.mimeType);
                        const downloadUrl = getDownloadUrl(att.hash);
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border bg-card group hover:bg-accent transition-colors duration-150",
                            "data-ocid": `documents.attachment.row.${att.id}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                Icon,
                                {
                                  size: 14,
                                  className: "text-muted-foreground flex-shrink-0"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-foreground truncate min-w-0 flex-1", children: att.filename }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground flex-shrink-0 whitespace-nowrap", children: formatBytes(att.size) }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "a",
                                {
                                  href: downloadUrl,
                                  target: "_blank",
                                  rel: "noopener noreferrer",
                                  className: "w-7 h-7 flex items-center justify-center rounded text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors duration-150 flex-shrink-0",
                                  title: `Download ${att.filename}`,
                                  "data-ocid": `documents.attachment.download.${att.id}`,
                                  "aria-label": `Download ${att.filename}`,
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "svg",
                                    {
                                      width: "12",
                                      height: "12",
                                      viewBox: "0 0 12 12",
                                      fill: "none",
                                      stroke: "currentColor",
                                      strokeWidth: "1.5",
                                      strokeLinecap: "round",
                                      strokeLinejoin: "round",
                                      children: [
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Download" }),
                                        /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M6 1v7M3 5l3 3 3-3M1 10h10" })
                                      ]
                                    }
                                  )
                                }
                              ),
                              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => handleDeleteAttachment(att.id),
                                  className: "w-7 h-7 flex items-center justify-center rounded text-muted-foreground/40 hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex-shrink-0",
                                  title: `Remove ${att.filename}`,
                                  "aria-label": `Remove ${att.filename}`,
                                  "data-ocid": `documents.attachment.delete.${att.id}`,
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                                }
                              )
                            ]
                          },
                          att.id
                        );
                      })
                    ]
                  }
                ),
                !hasAttachmentActivity && canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: handleAttachClick,
                    disabled: atAttachmentLimit,
                    className: "flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors duration-150 disabled:opacity-40 disabled:cursor-not-allowed",
                    "data-ocid": "documents.attachments.empty_cta",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 11 }),
                      "No attachments — click to add one"
                    ]
                  }
                )
              ]
            }
          )
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: isMobile ? "absolute inset-0 z-10" : "flex-shrink-0 border-l border-border flex flex-col",
          style: {
            width: isMobile ? "100%" : void 0,
            minWidth: isMobile ? void 0 : "220px",
            maxWidth: isMobile ? void 0 : "280px",
            flex: isMobile ? void 0 : "0 0 clamp(220px, 22vw, 280px)",
            opacity: panelOpen ? 1 : 0,
            pointerEvents: panelOpen ? "auto" : "none",
            visibility: panelOpen ? "visible" : "hidden",
            transition: "opacity 0.2s ease",
            background: "var(--card)"
          },
          children: [
            sidePanel === "comments" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground", children: "Comments" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSidePanel("none"),
                    className: "w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150",
                    "data-ocid": "documents.comments.close",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-3 space-y-3", children: comments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  MessageSquare,
                  {
                    size: 24,
                    className: "text-muted-foreground/20 mb-2"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground", children: "No comments yet" })
              ] }) : comments.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "bg-muted/40 rounded-lg p-3 group hover:bg-muted/60 transition-colors duration-150",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] font-semibold flex-shrink-0",
                            style: {
                              background: getAuthorColor(c.author)
                            },
                            children: getInitials(c.author)
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-foreground", children: c.author })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: c.timestamp }),
                        canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => deleteComment(c.id),
                            className: "w-5 h-5 rounded flex items-center justify-center opacity-0 group-hover:opacity-100 text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-opacity duration-150",
                            "data-ocid": "documents.comment.delete",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10 })
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-foreground leading-relaxed", children: c.text })
                  ]
                },
                c.id
              )) }),
              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 border-t border-border flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    value: commentDraft,
                    onChange: (e) => setCommentDraft(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        addComment();
                      }
                    },
                    placeholder: "Add a comment\\u2026",
                    rows: 2,
                    className: "w-full px-3 py-2 rounded-lg border border-input text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none bg-background text-foreground placeholder:text-muted-foreground",
                    "data-ocid": "documents.comment.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: addComment,
                    disabled: !commentDraft.trim(),
                    className: "mt-2 w-full h-8 text-[12px] font-medium text-primary-foreground bg-primary rounded-lg disabled:opacity-40 hover:bg-primary/90 transition-colors duration-150",
                    "data-ocid": "documents.comment.submit",
                    children: "Add Comment"
                  }
                )
              ] })
            ] }),
            sidePanel === "versions" && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground", children: "Version History" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setSidePanel("none"),
                    className: "w-6 h-6 rounded-md flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground transition-colors duration-150",
                    "data-ocid": "documents.versions.close",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: versions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-8 text-center px-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  History,
                  {
                    size: 24,
                    className: "text-muted-foreground/20 mb-2"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground", children: "No versions saved yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground/60 mt-1", children: "Versions are saved when you exit the editor" })
              ] }) : versions.map((v, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setPreviewVersion(
                    (previewVersion == null ? void 0 : previewVersion.id) === v.id ? null : v
                  ),
                  className: `w-full text-left px-4 py-3 border-b border-border/60 hover:bg-accent transition-colors duration-150 ${(previewVersion == null ? void 0 : previewVersion.id) === v.id ? "bg-primary/5" : ""}`,
                  "data-ocid": `documents.version.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: idx === 0 ? "Latest" : `Version ${versions.length - idx}` }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                        v.wordCount,
                        "w"
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: v.timestamp }),
                    (previewVersion == null ? void 0 : previewVersion.id) === v.id && canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: (e) => {
                          e.stopPropagation();
                          restoreVersion(v);
                        },
                        className: "flex items-center gap-1 mt-2 text-[11px] text-muted-foreground border border-border rounded px-2 py-0.5 hover:bg-accent hover:text-foreground transition-colors duration-150",
                        "data-ocid": "documents.version.restore",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(RotateCcw, { size: 10 }),
                          " Restore this version"
                        ]
                      }
                    )
                  ]
                },
                v.id
              )) }),
              previewVersion && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 border-t border-border p-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground mb-2 font-medium uppercase tracking-wide", children: "Preview" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-[12px] text-foreground leading-relaxed overflow-y-auto rounded-lg border border-border bg-muted/20 p-2",
                    style: { maxHeight: "120px" },
                    dangerouslySetInnerHTML: {
                      __html: sanitizeHtml(previewVersion.content)
                    }
                  }
                )
              ] })
            ] })
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex flex-col h-full overflow-hidden",
      style: { opacity: isLoading ? 0 : 1, transition: "opacity 200ms ease" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-6", children: [
        !canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(ReadOnlyBanner, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(FilterTabs, { tabs: filters, active: filter, onChange: setFilter }),
          canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "h-8 px-3 text-[13px] font-medium gap-1.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90",
              onClick: createDoc,
              "data-ocid": "documents.new.primary_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 14 }),
                "New Document"
              ]
            }
          )
        ] }),
        displayedDocs.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "documents.list.empty_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 20 }),
            heading: "No documents yet",
            subtext: "Create your first document to get started",
            action: canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: createDoc,
                className: "text-[12px] text-primary hover:text-primary/70 transition-colors duration-150 flex items-center gap-1",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 12 }),
                  " New Document"
                ]
              }
            ) : void 0
          }
        ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [
            visibleDocs.map((doc, idx) => {
              var _a;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "bg-card rounded-xl border border-border p-4 hover:bg-accent/30 hover:border-border transition-colors duration-150 cursor-pointer text-left",
                  onClick: () => openDoc(doc),
                  "data-ocid": `documents.doc.item.${idx + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          className: "text-[10px] px-2 py-0.5 border-0",
                          style: {
                            background: `${TEMPLATE_ACCENT[doc.template] ?? DOCUMENT_TEMPLATE_FALLBACK}1a`,
                            color: TEMPLATE_ACCENT[doc.template] ?? DOCUMENT_TEMPLATE_FALLBACK
                          },
                          children: doc.template
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        (((_a = doc.attachments) == null ? void 0 : _a.length) ?? 0) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-0.5 text-[10px] text-muted-foreground", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 10 }),
                          doc.attachments.length
                        ] }),
                        doc.shared && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Globe,
                          {
                            size: 12,
                            className: "text-primary/60 flex-shrink-0"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        FileText,
                        {
                          size: 14,
                          className: "text-primary flex-shrink-0"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-[13px] text-foreground line-clamp-2", children: doc.title })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1 mb-3", children: doc.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-[11px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground",
                        children: tag
                      },
                      tag
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-[11px] text-muted-foreground", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10 }),
                        " ",
                        doc.updatedAt
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                        doc.wordCount,
                        " words"
                      ] })
                    ] })
                  ]
                },
                doc.id
              );
            }),
            canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: createDoc,
                className: "flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-border p-4 hover:border-primary/40 hover:bg-primary/5 transition-colors duration-150 min-h-[120px]",
                "data-ocid": "documents.new.secondary_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 20, className: "text-muted-foreground/40 mb-2" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] text-muted-foreground", children: "New Document" })
                ]
              }
            )
          ] }),
          displayedDocs.length > visibleCount && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-5 flex justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setVisibleCount((v) => v + 25),
              className: "h-9 px-5 rounded-lg border border-border text-[13px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
              "aria-label": "Load more documents",
              "data-ocid": "documents.load_more",
              children: [
                "Load 25 more (",
                displayedDocs.length - visibleCount,
                " ",
                "remaining)"
              ]
            }
          ) })
        ] })
      ] }) })
    }
  );
}
const DocumentsPage_default = reactExports.memo(DocumentsPage);
export {
  DocumentsPage_default as default
};
