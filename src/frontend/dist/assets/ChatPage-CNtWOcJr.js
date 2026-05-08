import { c as createLucideIcon, r as reactExports, h as useEffectiveRole, i as useRole, u as useBackend, k as useIsMobile, l as useToast, j as jsxRuntimeExports, m as CHAT_PANEL_BORDER, n as CHAT_PANEL_BG, X, o as Plus, b as cn, p as Send, t as toastMessage, q as MUTED_COLOR, v as loadConfig, H as HttpAgent, w as StorageClient } from "./index-DOQ1pHde.js";
import { g as getAuthorColor, a as getMimeIcon, f as formatBytes, P as Paperclip } from "./colors-C9aA0QOq.js";
import { g as getInitials } from "./text-B-_b0Spy.js";
import { C as Check } from "./check-B-Ahkoux.js";
import { T as Trash2 } from "./trash-2-db0hXM_t.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
];
const Pencil = createLucideIcon("pencil", __iconNode);
const DEFAULT_CHANNELS_SEED = ["general", "design", "engineering", "product"];
const MAX_FILE_SIZE = 10 * 1024 * 1024;
const REACTION_EMOJIS = [
  "👍",
  "❤️",
  "😄",
  "🎉",
  "🔥"
];
const ATTACHMENT_MARKER = "​[ATTACHMENT:";
function parseAttachment(content) {
  const markerIdx = content.indexOf(ATTACHMENT_MARKER);
  if (markerIdx === -1) return { text: content, attachment: null };
  const jsonStart = markerIdx + ATTACHMENT_MARKER.length;
  const jsonEnd = content.indexOf("]", jsonStart);
  if (jsonEnd === -1) return { text: content, attachment: null };
  try {
    const attachment = JSON.parse(
      content.slice(jsonStart, jsonEnd)
    );
    const text = content.slice(0, markerIdx).trim();
    return { text, attachment };
  } catch {
    return { text: content, attachment: null };
  }
}
function reactionsToMap(arr) {
  const map = {};
  for (const r of arr) {
    if (r.users.length > 0) map[r.emoji] = r.users;
  }
  return map;
}
const SEED_MESSAGES = [
  {
    id: "msg-1",
    channelId: "general",
    content: "Good morning everyone! Ready to crush Q2? 🚀",
    authorName: "Alex Chen",
    timestamp: "9:02 AM",
    edited: false,
    reactions: {},
    threads: []
  },
  {
    id: "msg-2",
    channelId: "general",
    content: "Morning! Just pushed the new auth changes. Can someone review the PR?",
    authorName: "Jordan Lee",
    timestamp: "9:15 AM",
    edited: false,
    reactions: {},
    threads: []
  },
  {
    id: "msg-3",
    channelId: "general",
    content: "On it! Also, design sync at 2pm today, don't forget 📅",
    authorName: "Maya Patel",
    timestamp: "9:18 AM",
    edited: false,
    reactions: {},
    threads: []
  },
  {
    id: "msg-4",
    channelId: "general",
    content: "The new dashboard mockups look great. Sharing the Figma link shortly.",
    authorName: "Sam Rivera",
    timestamp: "10:30 AM",
    edited: false,
    reactions: {},
    threads: []
  },
  {
    id: "msg-5",
    channelId: "general",
    content: "Budget tracker is updated for Q2. Check the Sheets file when you get a chance.",
    authorName: "Alex Chen",
    timestamp: "11:45 AM",
    edited: false,
    reactions: {},
    threads: []
  }
];
async function resolveAttachmentUrl(hash) {
  var _a;
  try {
    const config = await loadConfig();
    const agent = new HttpAgent({ host: config.backend_host });
    if ((_a = config.backend_host) == null ? void 0 : _a.includes("localhost")) {
      await agent.fetchRootKey().catch(() => null);
    }
    const client = new StorageClient(
      config.bucket_name,
      config.storage_gateway_url,
      config.backend_canister_id,
      config.project_id,
      agent
    );
    return await client.getDirectURL(hash);
  } catch {
    return "";
  }
}
async function uploadAttachmentFile(file, onProgress) {
  var _a;
  const config = await loadConfig();
  const agent = new HttpAgent({ host: config.backend_host });
  if ((_a = config.backend_host) == null ? void 0 : _a.includes("localhost")) {
    await agent.fetchRootKey().catch(() => null);
  }
  const client = new StorageClient(
    config.bucket_name,
    config.storage_gateway_url,
    config.backend_canister_id,
    config.project_id,
    agent
  );
  const bytes = new Uint8Array(await file.arrayBuffer());
  return client.putFile(bytes, onProgress);
}
function AttachmentPreviewChip({
  att,
  resolvedUrl,
  compact
}) {
  const isImage = att.mimeType.startsWith("image/");
  const Icon = getMimeIcon(att.mimeType);
  const [imgLoaded, setImgLoaded] = reactExports.useState(false);
  if (isImage && resolvedUrl && !compact) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 space-y-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "relative rounded-md overflow-hidden border border-border",
          style: { maxWidth: 160, background: MUTED_COLOR },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: resolvedUrl,
                alt: att.filename,
                onLoad: () => setImgLoaded(true),
                className: "block w-full",
                style: {
                  maxWidth: 160,
                  maxHeight: 200,
                  objectFit: "contain",
                  opacity: imgLoaded ? 1 : 0,
                  transition: "opacity 0.2s ease"
                }
              }
            ),
            !imgLoaded && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-40 h-24 rounded-md animate-pulse",
                style: { background: MUTED_COLOR }
              }
            )
          ]
        }
      ),
      resolvedUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "a",
        {
          href: resolvedUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          download: att.filename,
          className: "text-[11px] text-primary hover:text-primary/70 transition-colors duration-150 block",
          children: [
            "Download ",
            att.filename
          ]
        }
      )
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-2 flex items-center gap-2 px-2.5 py-2 rounded-md border border-border bg-muted/30 max-w-[240px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: "text-muted-foreground" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-medium text-foreground truncate", children: att.filename }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] text-muted-foreground", children: formatBytes(att.size) })
    ] }),
    resolvedUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "a",
      {
        href: resolvedUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        download: att.filename,
        className: "flex-shrink-0 text-[11px] px-2 py-1 rounded-md text-primary hover:bg-accent transition-colors duration-150 font-medium",
        children: "Download"
      }
    )
  ] });
}
function ChatPage() {
  const { canEdit } = useEffectiveRole();
  const { isAdmin } = useRole();
  const { backend: actor, isFetching } = useBackend();
  const isMobile = useIsMobile();
  const toast = useToast();
  const [mobileChannelOpen, setMobileChannelOpen] = reactExports.useState(false);
  const [channels, setChannels] = reactExports.useState([]);
  const [activeChannel, setActiveChannel] = reactExports.useState("general");
  const [input, setInput] = reactExports.useState("");
  const [messages, setMessages] = reactExports.useState([]);
  const [isLoading, setIsLoading] = reactExports.useState(true);
  const [editingMsgId, setEditingMsgId] = reactExports.useState(null);
  const [editDraft, setEditDraft] = reactExports.useState("");
  const [threadMsgId, setThreadMsgId] = reactExports.useState(null);
  const [threadInput, setThreadInput] = reactExports.useState("");
  const [newChannelOpen, setNewChannelOpen] = reactExports.useState(false);
  const [newChannelName, setNewChannelName] = reactExports.useState("");
  const [confirmDeleteChannel, setConfirmDeleteChannel] = reactExports.useState(null);
  const [msgPageSize, setMsgPageSize] = reactExports.useState(25);
  const [pendingFile, setPendingFile] = reactExports.useState(null);
  const [uploadProgress, setUploadProgress] = reactExports.useState(null);
  const [fileError, setFileError] = reactExports.useState(null);
  const fileInputRef = reactExports.useRef(null);
  const loadedReactionsRef = reactExports.useRef(/* @__PURE__ */ new Set());
  const messagesEndRef = reactExports.useRef(null);
  const messageInputRef = reactExports.useRef(null);
  const fileErrorTimerRef = reactExports.useRef(null);
  const isLoadingRef = reactExports.useRef(isLoading);
  isLoadingRef.current = isLoading;
  const prevChannelFocusRef = reactExports.useRef(null);
  if (!isLoadingRef.current && prevChannelFocusRef.current !== activeChannel) {
    prevChannelFocusRef.current = activeChannel;
    setTimeout(() => {
      var _a;
      return (_a = messageInputRef.current) == null ? void 0 : _a.focus();
    }, 50);
  }
  reactExports.useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [backendChannels, backendMessages] = await Promise.all([
          actor.getChannels(),
          actor.getChatMessages()
        ]);
        if (!cancelled) {
          const channelNames = backendChannels.length > 0 ? backendChannels.map((c) => c.name) : DEFAULT_CHANNELS_SEED;
          setChannels(channelNames);
          const baseMessages = backendMessages.length > 0 ? backendMessages : SEED_MESSAGES;
          const enriched = await Promise.all(
            baseMessages.map(async (m) => {
              try {
                const [reactionsArr, threadReplies] = await Promise.all([
                  actor.getReactions(m.id),
                  actor.getThreadReplies(m.id)
                ]);
                loadedReactionsRef.current.add(m.id);
                const msg = {
                  ...m,
                  reactions: reactionsToMap(reactionsArr),
                  threads: threadReplies.map((r) => ({
                    id: r.id,
                    author: r.authorName,
                    text: r.content,
                    timestamp: r.timestamp
                  }))
                };
                const { attachment } = parseAttachment(m.content);
                if (attachment == null ? void 0 : attachment.hash) {
                  const url = await resolveAttachmentUrl(attachment.hash).catch(
                    () => ""
                  );
                  if (url) msg._resolvedAttachmentUrl = url;
                }
                return msg;
              } catch {
                return { ...m, reactions: {}, threads: [] };
              }
            })
          );
          if (!cancelled) {
            setMessages(enriched);
            setIsLoading(false);
          }
        }
      } catch (err) {
        toast.error(toastMessage(err, "load chat messages"), {
          category: "polling-chat"
        });
        if (!cancelled) {
          setChannels(DEFAULT_CHANNELS_SEED);
          setMessages(SEED_MESSAGES);
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [actor, isFetching, toast]);
  const messagesRef = reactExports.useRef(messages);
  messagesRef.current = messages;
  const prevChannelRef = reactExports.useRef(activeChannel);
  if (prevChannelRef.current !== activeChannel) {
    prevChannelRef.current = activeChannel;
    setMsgPageSize(25);
  }
  reactExports.useEffect(() => {
    if (!actor || isFetching || isLoading) return;
    let cancelled = false;
    async function refreshChannelData() {
      const channelMsgs = messagesRef.current.filter(
        (m) => m.channelId === activeChannel
      );
      for (const msg of channelMsgs) {
        if (cancelled) break;
        try {
          const [reactionsArr, threadReplies] = await Promise.all([
            actor.getReactions(msg.id),
            actor.getThreadReplies(msg.id)
          ]);
          if (!cancelled) {
            setMessages(
              (prev) => prev.map(
                (m) => m.id === msg.id ? {
                  ...m,
                  reactions: reactionsToMap(reactionsArr),
                  threads: threadReplies.map((r) => ({
                    id: r.id,
                    author: r.authorName,
                    text: r.content,
                    timestamp: r.timestamp
                  }))
                } : m
              )
            );
          }
        } catch {
        }
      }
    }
    refreshChannelData();
    return () => {
      cancelled = true;
    };
  }, [activeChannel, actor, isFetching, isLoading]);
  function handleFileSelect(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    e.target.value = "";
    if (file.size > MAX_FILE_SIZE) {
      showFileError("File must be 10 MB or less.");
      return;
    }
    const previewObjectUrl = file.type.startsWith("image/") ? URL.createObjectURL(file) : void 0;
    setPendingFile({ file, previewObjectUrl });
    setFileError(null);
  }
  function showFileError(msg) {
    setFileError(msg);
    if (fileErrorTimerRef.current) clearTimeout(fileErrorTimerRef.current);
    fileErrorTimerRef.current = setTimeout(() => setFileError(null), 3e3);
  }
  function clearPendingFile() {
    if (pendingFile == null ? void 0 : pendingFile.previewObjectUrl)
      URL.revokeObjectURL(pendingFile.previewObjectUrl);
    setPendingFile(null);
    setUploadProgress(null);
  }
  const handleSend = async () => {
    if (!input.trim() && !pendingFile || !canEdit || !actor) return;
    const msgId = `msg-${Date.now()}`;
    const timestamp = (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
    const finalContent = input.trim();
    let resolvedAttachmentUrl;
    let attachment = null;
    if (pendingFile) {
      setUploadProgress(0);
      try {
        const { hash } = await uploadAttachmentFile(
          pendingFile.file,
          (pct) => setUploadProgress(pct)
        );
        attachment = {
          hash,
          filename: pendingFile.file.name,
          mimeType: pendingFile.file.type,
          size: pendingFile.file.size
        };
        resolvedAttachmentUrl = await resolveAttachmentUrl(hash).catch(
          () => ""
        );
      } catch (_err) {
        toast.error("Upload failed — please try again.");
        showFileError("Upload failed. Please try again.");
        setUploadProgress(null);
        return;
      }
    }
    if (!finalContent && !attachment) return;
    const msg = {
      id: msgId,
      channelId: activeChannel,
      content: finalContent,
      authorName: "You",
      timestamp,
      edited: false,
      reactions: {},
      threads: [],
      _resolvedAttachmentUrl: resolvedAttachmentUrl,
      ...attachment ? { _localAttachment: attachment } : {}
    };
    setMessages((prev) => [...prev, msg]);
    setInput("");
    clearPendingFile();
    setUploadProgress(null);
    setTimeout(
      () => {
        var _a;
        return (_a = messagesEndRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
      },
      50
    );
    try {
      await actor.sendChatMessage({
        id: msg.id,
        channelId: msg.channelId,
        content: msg.content,
        authorName: msg.authorName,
        timestamp: msg.timestamp,
        edited: false
      });
      if (attachment) {
        try {
          await actor.setChatMessageAttachment(msg.id, {
            id: msg.id,
            hash: attachment.hash,
            filename: attachment.filename,
            mimeType: attachment.mimeType,
            size: BigInt(attachment.size),
            uploadedAt: BigInt(Date.now())
          });
        } catch (attErr) {
          toast.error(toastMessage(attErr, "save attachment metadata"));
        }
      }
    } catch (err) {
      toast.error(toastMessage(err, "send message"));
    }
  };
  const toggleReaction = async (msgId, emoji) => {
    if (!actor) return;
    const msg = messages.find((m) => m.id === msgId);
    if (!msg) return;
    const hasMe = (msg.reactions[emoji] ?? []).includes("You");
    setMessages(
      (prev) => prev.map((m) => {
        if (m.id !== msgId) return m;
        const current = m.reactions[emoji] ?? [];
        const nextArr = hasMe ? current.filter((u) => u !== "You") : [...current, "You"];
        const updated = { ...m.reactions, [emoji]: nextArr };
        if (nextArr.length === 0) delete updated[emoji];
        return { ...m, reactions: updated };
      })
    );
    try {
      if (hasMe) {
        await actor.removeReaction(msgId, emoji);
      } else {
        await actor.addReaction(msgId, emoji);
      }
      const freshReactions = await actor.getReactions(msgId);
      setMessages(
        (prev) => prev.map(
          (m) => m.id === msgId ? { ...m, reactions: reactionsToMap(freshReactions) } : m
        )
      );
    } catch (err) {
      toast.error(toastMessage(err, "update reaction"));
    }
  };
  const startEdit = (msg) => {
    setEditingMsgId(msg.id);
    setEditDraft(msg.content);
  };
  const cancelEdit = () => {
    setEditingMsgId(null);
    setEditDraft("");
  };
  const saveEdit = async (msgId) => {
    if (!editDraft.trim()) return;
    const msg = messages.find((m) => m.id === msgId);
    if (!msg) return;
    setMessages(
      (prev) => prev.map(
        (m) => m.id === msgId ? { ...m, content: editDraft.trim(), edited: true } : m
      )
    );
    setEditingMsgId(null);
    try {
      await (actor == null ? void 0 : actor.updateChatMessage({
        id: msg.id,
        channelId: msg.channelId,
        content: editDraft.trim(),
        authorName: msg.authorName,
        timestamp: msg.timestamp,
        edited: true
      }));
    } catch (err) {
      toast.error(toastMessage(err, "update message"));
    }
  };
  const deleteMsg = async (msgId) => {
    if (threadMsgId === msgId) setThreadMsgId(null);
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
    try {
      await (actor == null ? void 0 : actor.deleteChatMessage(msgId));
    } catch (err) {
      toast.error(toastMessage(err, "delete message"));
    }
  };
  const openThread = async (msgId) => {
    setThreadMsgId(msgId);
    if (!actor) return;
    try {
      const replies = await actor.getThreadReplies(msgId);
      setMessages(
        (prev) => prev.map(
          (m) => m.id === msgId ? {
            ...m,
            threads: replies.map((r) => ({
              id: r.id,
              author: r.authorName,
              text: r.content,
              timestamp: r.timestamp
            }))
          } : m
        )
      );
    } catch (err) {
      toast.error(toastMessage(err, "load thread replies"));
    }
  };
  const addThreadReply = async (msgId) => {
    if (!threadInput.trim() || !canEdit || !actor) return;
    const text = threadInput.trim();
    const optimistic = {
      id: `tr-opt-${Date.now()}`,
      author: "You",
      text,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    setMessages(
      (prev) => prev.map(
        (m) => m.id !== msgId ? m : { ...m, threads: [...m.threads ?? [], optimistic] }
      )
    );
    setThreadInput("");
    try {
      const result = await actor.addThreadReply(msgId, text, "You");
      if (result.__kind__ === "ok") {
        const saved = result.ok;
        setMessages(
          (prev) => prev.map((m) => {
            if (m.id !== msgId) return m;
            return {
              ...m,
              threads: m.threads.map(
                (t) => t.id === optimistic.id ? {
                  id: saved.id,
                  author: saved.authorName,
                  text: saved.content,
                  timestamp: saved.timestamp
                } : t
              )
            };
          })
        );
      }
    } catch (err) {
      toast.error(toastMessage(err, "add thread reply"));
    }
  };
  const deleteThreadReply = async (msgId, replyId) => {
    if (!actor) return;
    setMessages(
      (prev) => prev.map(
        (m) => m.id !== msgId ? m : { ...m, threads: m.threads.filter((t) => t.id !== replyId) }
      )
    );
    try {
      await actor.deleteThreadReply(replyId);
    } catch (err) {
      toast.error(toastMessage(err, "delete thread reply"));
    }
  };
  const deleteChannel = async (channelName) => {
    setChannels((prev) => prev.filter((c) => c !== channelName));
    if (activeChannel === channelName) {
      const remaining = channels.filter((c) => c !== channelName);
      setActiveChannel(remaining[0] ?? "general");
    }
    setConfirmDeleteChannel(null);
    try {
      const matchedChannel = await (actor == null ? void 0 : actor.getChannels());
      const ch = matchedChannel == null ? void 0 : matchedChannel.find((c) => c.name === channelName);
      if (ch) await (actor == null ? void 0 : actor.deleteChannel(ch.id));
    } catch (err) {
      toast.error(toastMessage(err, "delete channel"));
    }
  };
  const addChannel = async () => {
    const name = newChannelName.trim().toLowerCase().replace(/\s+/g, "-");
    if (!name || channels.includes(name)) return;
    setChannels([...channels, name]);
    setNewChannelName("");
    setNewChannelOpen(false);
    setActiveChannel(name);
    try {
      await (actor == null ? void 0 : actor.createChannel({
        id: `ch-${Date.now()}`,
        name,
        description: ""
      }));
    } catch (err) {
      toast.error(toastMessage(err, "create channel"));
    }
  };
  const channelMessages = messages.filter((m) => m.channelId === activeChannel);
  const totalChannelMsgs = channelMessages.length;
  const visibleMessages = channelMessages.slice(
    Math.max(0, totalChannelMsgs - msgPageSize)
  );
  const hasEarlierMessages = totalChannelMsgs > msgPageSize;
  const threadMsg = threadMsgId ? messages.find((m) => m.id === threadMsgId) : null;
  const threadPanelOpen = threadMsg != null;
  const ChannelItem = ({
    ch,
    onSelect,
    showDelete
  }) => {
    const isConfirming = confirmDeleteChannel === ch;
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: onSelect,
          className: cn(
            "relative flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-[13px] transition-colors duration-150 pr-8",
            activeChannel === ch ? "text-white" : "text-white/50 hover:text-white/80"
          ),
          "data-ocid": "chat.channel.link",
          children: [
            activeChannel === ch && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full bg-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 13, className: "flex-shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate flex-1 text-left", children: ch })
          ]
        }
      ),
      showDelete && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: (e) => {
            e.stopPropagation();
            setConfirmDeleteChannel(isConfirming ? null : ch);
          },
          className: "absolute right-1 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-white/30 hover:text-destructive/80 hover:bg-destructive/10",
          title: "Delete channel",
          "data-ocid": "chat.channel.delete_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 11 })
        }
      ),
      isConfirming && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "mx-1 mb-1 px-2 py-2 rounded-lg border border-destructive/20 bg-destructive/10",
          style: { opacity: 1, transition: "opacity 0.15s ease" },
          "data-ocid": "chat.channel.delete_confirm",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-destructive/80 mb-1.5 leading-snug", children: [
              "Delete #",
              ch,
              "? All messages will be lost."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => deleteChannel(ch),
                  className: "flex-1 h-6 text-[11px] font-medium rounded bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors duration-150",
                  "data-ocid": "chat.channel.delete_confirm_button",
                  children: "Confirm Delete"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setConfirmDeleteChannel(null),
                  className: "h-6 px-2 text-[11px] rounded text-white/40 hover:bg-white/10 transition-colors duration-150",
                  "data-ocid": "chat.channel.delete_cancel_button",
                  children: "Cancel"
                }
              )
            ] })
          ]
        }
      )
    ] });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "h-full flex flex-row",
      style: { opacity: isLoading ? 0 : 1, transition: "opacity 0.2s ease" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            className: "hidden",
            onChange: handleFileSelect,
            "data-ocid": "chat.attachment.input"
          }
        ),
        isMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "fixed inset-0 z-30 md:hidden",
            style: {
              opacity: mobileChannelOpen ? 1 : 0,
              pointerEvents: mobileChannelOpen ? "auto" : "none",
              visibility: mobileChannelOpen ? "visible" : "hidden",
              transition: "opacity 0.15s ease"
            },
            "aria-hidden": !mobileChannelOpen,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 bg-black/50",
                  onClick: () => setMobileChannelOpen(false),
                  role: "presentation"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "absolute left-0 top-0 bottom-0 w-56 flex flex-col border-r",
                  style: {
                    background: CHAT_PANEL_BG,
                    borderColor: CHAT_PANEL_BORDER
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "px-3 py-4 border-b flex items-center justify-between",
                        style: { borderColor: CHAT_PANEL_BORDER },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold tracking-widest uppercase text-white/30", children: "Channels" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => setMobileChannelOpen(false),
                              className: "w-6 h-6 flex items-center justify-center rounded text-white/40 hover:bg-white/10 transition-colors duration-150",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14 })
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto py-2 px-2 space-y-0.5", children: channels.map((ch) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      ChannelItem,
                      {
                        ch,
                        onSelect: () => {
                          setActiveChannel(ch);
                          setMobileChannelOpen(false);
                        }
                      },
                      ch
                    )) })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "w-52 flex-shrink-0 flex-col border-r hidden md:flex",
            style: { background: CHAT_PANEL_BG, borderColor: CHAT_PANEL_BORDER },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "px-3 py-4 border-b",
                  style: { borderColor: CHAT_PANEL_BORDER },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[11px] font-semibold tracking-widest uppercase text-white/30", children: "Channels" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto py-2 px-2 space-y-0.5", children: channels.map((ch) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                ChannelItem,
                {
                  ch,
                  onSelect: () => setActiveChannel(ch),
                  showDelete: true
                },
                ch
              )) }),
              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-2 border-t",
                  style: { borderColor: CHAT_PANEL_BORDER },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        style: {
                          height: "40px",
                          opacity: newChannelOpen ? 1 : 0,
                          pointerEvents: newChannelOpen ? "auto" : "none",
                          visibility: newChannelOpen ? "visible" : "hidden",
                          transition: "opacity 0.2s ease"
                        },
                        className: "mb-1",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "input",
                            {
                              value: newChannelName,
                              onChange: (e) => setNewChannelName(e.target.value),
                              onKeyDown: (e) => {
                                if (e.key === "Enter") addChannel();
                                if (e.key === "Escape") {
                                  setNewChannelOpen(false);
                                  setNewChannelName("");
                                }
                              },
                              placeholder: "channel-name",
                              className: "flex-1 h-7 px-2 rounded text-[12px] bg-background outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 text-foreground",
                              "data-ocid": "chat.new_channel.input"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: addChannel,
                              className: "w-7 h-7 flex items-center justify-center rounded bg-primary text-primary-foreground transition-colors duration-150",
                              "data-ocid": "chat.new_channel.confirm",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 12 })
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => {
                                setNewChannelOpen(false);
                                setNewChannelName("");
                              },
                              className: "w-7 h-7 flex items-center justify-center rounded text-white/40 hover:bg-white/10 transition-colors duration-150",
                              "data-ocid": "chat.new_channel.cancel",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 12 })
                            }
                          )
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setNewChannelOpen((v) => !v),
                        className: "flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-[12px] text-white/30 hover:bg-white/10 hover:text-white/50 transition-colors duration-150",
                        "data-ocid": "chat.new_channel.button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 13 }),
                          "New Channel"
                        ]
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-5 py-3.5 border-b border-border bg-card", children: [
            isMobile && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setMobileChannelOpen(true),
                className: "w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted mr-1 transition-colors duration-150",
                "aria-label": "Show channels",
                "data-ocid": "chat.mobile_channels.button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { size: 16 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 15, className: "text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[14px] text-foreground", children: activeChannel }),
            threadPanelOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs text-muted-foreground font-medium", children: "Thread open" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-5 space-y-1 bg-background", children: [
            channelMessages.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center h-full text-center",
                "data-ocid": "chat.messages.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 28, className: "text-muted-foreground/20 mb-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[13px] text-muted-foreground", children: [
                    "No messages yet in #",
                    activeChannel
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground/60 mt-1", children: "Be the first to say something!" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              hasEarlierMessages && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setMsgPageSize((v) => v + 25),
                  className: "h-8 px-4 rounded-full border border-border text-[12px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1",
                  "aria-label": "Load earlier messages",
                  "data-ocid": "chat.load_earlier",
                  children: [
                    "Load earlier messages (",
                    totalChannelMsgs - msgPageSize,
                    " ",
                    "older)"
                  ]
                }
              ) }),
              visibleMessages.map((msg, idx) => {
                var _a;
                const color = getAuthorColor(msg.authorName);
                const isMe = msg.authorName === "You";
                const showHeader = idx === 0 || visibleMessages[idx - 1].authorName !== msg.authorName;
                const isEditing = editingMsgId === msg.id;
                const reactionEntries = Object.entries(msg.reactions).filter(
                  ([, users]) => users.length > 0
                );
                const threadCount = ((_a = msg.threads) == null ? void 0 : _a.length) ?? 0;
                const { text: displayText, attachment: parsedAttachment } = parseAttachment(msg.content);
                const attachment = parsedAttachment ?? msg._localAttachment ?? null;
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: cn(
                      "group relative flex gap-2.5 px-2 py-1 rounded-lg hover:bg-muted/50 transition-colors duration-150",
                      isMe && "flex-row-reverse",
                      showHeader ? "mt-3" : "mt-0"
                    ),
                    "data-ocid": `chat.message.item.${idx + 1}`,
                    children: [
                      showHeader ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[11px] font-semibold mt-0.5",
                          style: { background: color },
                          children: getInitials(msg.authorName)
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 flex-shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-[72%] min-w-0", children: [
                        showHeader && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: cn(
                              "flex items-baseline gap-2 mb-0.5",
                              isMe && "flex-row-reverse"
                            ),
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-semibold text-foreground", children: msg.authorName }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: msg.timestamp })
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            style: { opacity: 1, transition: "opacity 0.2s ease" },
                            children: isEditing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "textarea",
                                {
                                  value: editDraft,
                                  onChange: (e) => setEditDraft(e.target.value),
                                  onKeyDown: (e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                      e.preventDefault();
                                      saveEdit(msg.id);
                                    } else if (e.key === "Escape") cancelEdit();
                                  },
                                  className: "w-full text-[13px] px-3 py-2 rounded-xl border border-primary outline-none resize-none leading-relaxed bg-background text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                                  style: { minHeight: "60px" },
                                  autoFocus: true,
                                  "data-ocid": "chat.edit.textarea"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: cn(
                                    "flex gap-2",
                                    isMe && "flex-row-reverse"
                                  ),
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () => saveEdit(msg.id),
                                        className: "text-[11px] px-2.5 py-1 rounded-lg font-medium text-primary-foreground bg-primary hover:bg-primary/90 transition-colors duration-150",
                                        "data-ocid": "chat.edit.save_button",
                                        children: "Save"
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: cancelEdit,
                                        className: "text-[11px] px-2.5 py-1 rounded-lg font-medium text-muted-foreground border border-border hover:bg-muted transition-colors duration-150",
                                        "data-ocid": "chat.edit.cancel_button",
                                        children: "Cancel"
                                      }
                                    )
                                  ]
                                }
                              )
                            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                              (displayText || !attachment) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: cn(
                                    "text-[13px] px-3 py-2 leading-relaxed text-foreground",
                                    isMe ? "bg-primary/10 rounded-[14px_14px_4px_14px]" : "bg-muted/40 rounded-[4px_14px_14px_14px]"
                                  ),
                                  children: [
                                    displayText,
                                    msg.edited && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1 text-[10px] text-muted-foreground italic", children: "[Edited]" })
                                  ]
                                }
                              ),
                              attachment && /* @__PURE__ */ jsxRuntimeExports.jsx(
                                AttachmentPreviewChip,
                                {
                                  att: attachment,
                                  resolvedUrl: msg._resolvedAttachmentUrl
                                }
                              )
                            ] })
                          }
                        ),
                        reactionEntries.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: cn(
                              "flex flex-wrap gap-1 mt-1",
                              isMe && "justify-end"
                            ),
                            children: reactionEntries.map(([emoji, users]) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "button",
                              {
                                type: "button",
                                onClick: () => toggleReaction(msg.id, emoji),
                                className: cn(
                                  "flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[11px] border transition-colors duration-150",
                                  users.includes("You") ? "bg-primary/10 border-primary/30 text-primary" : "bg-muted/40 border-border text-muted-foreground"
                                ),
                                "data-ocid": "chat.reaction.toggle",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: emoji }),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: users.length })
                                ]
                              },
                              emoji
                            ))
                          }
                        ),
                        threadCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "button",
                          {
                            type: "button",
                            onClick: () => openThread(msg.id),
                            className: "flex items-center gap-1 mt-1 text-xs text-primary hover:text-primary/70 transition-colors duration-150",
                            "data-ocid": "chat.thread.count",
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 10 }),
                              threadCount,
                              " ",
                              threadCount === 1 ? "reply" : "replies"
                            ]
                          }
                        )
                      ] }),
                      !isEditing && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: cn(
                            "absolute top-1 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10",
                            isMe ? "left-2" : "right-2"
                          ),
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-0.5 px-1.5 py-1 rounded-lg border border-border shadow-sm bg-card", children: [
                            REACTION_EMOJIS.map((emoji) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => toggleReaction(msg.id, emoji),
                                className: "w-6 h-6 flex items-center justify-center rounded text-[13px] hover:bg-muted transition-colors duration-150",
                                title: `React with ${emoji}`,
                                "data-ocid": "chat.reaction.button",
                                children: emoji
                              },
                              emoji
                            )),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 mx-0.5 bg-border" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "button",
                              {
                                type: "button",
                                onClick: () => threadMsgId === msg.id ? setThreadMsgId(null) : openThread(msg.id),
                                className: "w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold text-muted-foreground hover:bg-muted hover:text-primary transition-colors duration-150",
                                title: "Reply in thread",
                                "data-ocid": "chat.thread.reply_button",
                                children: "#"
                              }
                            ),
                            isMe && canEdit && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 mx-0.5 bg-border" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => startEdit(msg),
                                  className: "w-6 h-6 flex items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150",
                                  title: "Edit message",
                                  "data-ocid": "chat.message.edit_button",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pencil, { size: 11 })
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => deleteMsg(msg.id),
                                  className: "w-6 h-6 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-colors duration-150",
                                  title: "Delete message",
                                  "data-ocid": "chat.message.delete_button",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 11 })
                                }
                              )
                            ] }),
                            !isMe && canEdit && isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-px h-4 mx-0.5 bg-border" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  onClick: () => deleteMsg(msg.id),
                                  className: "w-6 h-6 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-colors duration-150",
                                  title: "Delete message (admin)",
                                  "data-ocid": "chat.message.admin_delete_button",
                                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 11 })
                                }
                              )
                            ] })
                          ] })
                        }
                      )
                    ]
                  },
                  msg.id
                );
              })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: messagesEndRef })
          ] }),
          canEdit ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border bg-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  height: "60px",
                  overflow: "hidden",
                  opacity: pendingFile ? 1 : 0,
                  pointerEvents: pendingFile ? "auto" : "none",
                  transition: "opacity 0.2s ease"
                },
                children: pendingFile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-3 flex items-start gap-2", children: [
                  pendingFile.previewObjectUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-md overflow-hidden flex-shrink-0 border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: pendingFile.previewObjectUrl,
                      alt: pendingFile.file.name,
                      className: "w-full h-full object-cover"
                    }
                  ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-muted", children: (() => {
                    const Icon = getMimeIcon(pendingFile.file.type);
                    return /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "text-muted-foreground" });
                  })() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] font-medium text-foreground truncate", children: pendingFile.file.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground", children: formatBytes(pendingFile.file.size) }),
                      uploadProgress !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-1 rounded-full overflow-hidden bg-muted", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "h-full rounded-full bg-primary",
                            style: { width: `${uploadProgress}%` }
                          }
                        ) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground", children: [
                          Math.round(uploadProgress),
                          "%"
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: clearPendingFile,
                      className: "w-5 h-5 flex items-center justify-center rounded text-muted-foreground hover:bg-muted transition-colors duration-150 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed",
                      title: "Remove attachment",
                      "data-ocid": "chat.attachment.cancel",
                      disabled: uploadProgress !== null && uploadProgress < 100,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 11 })
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                style: {
                  height: "24px",
                  overflow: "hidden",
                  opacity: fileError ? 1 : 0,
                  pointerEvents: fileError ? "auto" : "none",
                  transition: "opacity 0.15s ease"
                },
                children: fileError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "px-4 text-[11px] text-destructive pt-1",
                    "data-ocid": "chat.attachment.error",
                    children: fileError
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 h-10 px-3 rounded-xl border border-input focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 bg-background", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    var _a;
                    return (_a = fileInputRef.current) == null ? void 0 : _a.click();
                  },
                  disabled: !!pendingFile || uploadProgress !== null,
                  className: "flex-shrink-0 w-6 h-6 flex items-center justify-center rounded transition-colors duration-150 disabled:opacity-0 text-muted-foreground hover:text-foreground hover:bg-muted",
                  title: "Attach a file",
                  "aria-label": "Attach a file",
                  "data-ocid": "chat.attachment.button",
                  style: { pointerEvents: pendingFile ? "none" : "auto" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Paperclip, { size: 14 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: messageInputRef,
                  value: input,
                  onChange: (e) => setInput(e.target.value),
                  onKeyDown: (e) => e.key === "Enter" && handleSend(),
                  placeholder: `Message #${activeChannel}…`,
                  className: "flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50 disabled:cursor-not-allowed",
                  "aria-label": `Message #${activeChannel}`,
                  "data-ocid": "chat.message.input"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleSend,
                  disabled: !input.trim() && !pendingFile,
                  className: "w-7 h-7 rounded-lg flex items-center justify-center bg-primary text-primary-foreground transition-colors duration-150 disabled:opacity-30",
                  "aria-label": "Send message",
                  "data-ocid": "chat.send.button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 12 })
                }
              )
            ] }) })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 border-t border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-10 px-4 rounded-xl flex items-center text-[12px] text-muted-foreground italic border border-border bg-muted/30",
              "data-ocid": "chat.readonly.banner",
              children: "You have read-only access to this channel."
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "flex-shrink-0 border-l border-border flex flex-col",
              isMobile && threadPanelOpen ? "absolute inset-0 z-20" : ""
            ),
            style: {
              width: isMobile ? "100%" : "300px",
              background: "var(--card)",
              opacity: threadPanelOpen ? 1 : 0,
              pointerEvents: threadPanelOpen ? "auto" : "none",
              visibility: threadPanelOpen ? "visible" : "hidden",
              transition: "opacity 0.2s ease"
            },
            "data-ocid": "chat.thread.panel",
            children: threadMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-[13px] text-foreground", children: "Thread" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setThreadMsgId(null),
                    className: "w-6 h-6 flex items-center justify-center rounded text-muted-foreground hover:bg-muted transition-colors duration-150",
                    "aria-label": "Close thread",
                    "data-ocid": "chat.thread.close",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 13 })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border bg-muted/20 flex-shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0",
                      style: { background: getAuthorColor(threadMsg.authorName) },
                      children: getInitials(threadMsg.authorName)
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-semibold text-foreground", children: threadMsg.authorName }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: threadMsg.timestamp })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground leading-relaxed line-clamp-3", children: parseAttachment(threadMsg.content).text || "(attachment)" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 overflow-y-auto p-3 space-y-3", children: (threadMsg.threads ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-6 text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 20, className: "text-muted-foreground/20 mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] text-muted-foreground", children: "No replies yet" })
              ] }) : (threadMsg.threads ?? []).map((reply) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 group", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-semibold",
                    style: { background: getAuthorColor(reply.author) },
                    children: getInitials(reply.author)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px] font-semibold text-foreground", children: reply.author }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: reply.timestamp }),
                    reply.author === "You" && canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: () => deleteThreadReply(threadMsg.id, reply.id),
                        className: "ml-auto opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-opacity duration-150",
                        title: "Delete reply",
                        "data-ocid": "chat.thread.delete_reply",
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 10 })
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[12px] text-foreground leading-relaxed mt-0.5 bg-muted/40 rounded-lg px-2.5 py-1.5", children: reply.text })
                ] })
              ] }, reply.id)) }),
              canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 border-t border-border flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    value: threadInput,
                    onChange: (e) => setThreadInput(e.target.value),
                    onKeyDown: (e) => {
                      if (e.key === "Enter") addThreadReply(threadMsg.id);
                    },
                    placeholder: "Reply in thread\\u2026",
                    className: "flex-1 h-8 px-3 rounded-lg border border-input text-[12px] bg-background text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
                    "data-ocid": "chat.thread.input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => addThreadReply(threadMsg.id),
                    disabled: !threadInput.trim(),
                    className: "w-8 h-8 rounded-lg flex items-center justify-center bg-primary text-primary-foreground transition-colors duration-150 disabled:opacity-30",
                    "data-ocid": "chat.thread.send_button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 11 })
                  }
                )
              ] }) })
            ] })
          }
        )
      ]
    }
  );
}
const ChatPage_default = reactExports.memo(ChatPage);
export {
  ChatPage_default as default
};
