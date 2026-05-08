import { cn } from "@/lib/utils";
import { loadConfig } from "@caffeineai/core-infrastructure";
import { StorageClient } from "@caffeineai/object-storage";
import { HttpAgent } from "@icp-sdk/core/agent";
import {
  Check,
  Hash,
  Menu,
  Paperclip,
  Pencil,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { memo, useEffect, useRef, useState } from "react";
import type { ChatMessage as BackendMessage, Channel } from "../backend.d";
import { useToast } from "../components/Toast";
import { useEffectiveRole } from "../context/RoleContext";
import { useRole } from "../context/RoleContext";
import { useIsMobile } from "../hooks/use-mobile";
import { useBackend } from "../hooks/useBackend";
import {
  CHAT_PANEL_BG,
  CHAT_PANEL_BORDER,
  MUTED_COLOR,
} from "../utils/appColors";
import { formatBytes, getMimeIcon } from "../utils/attachments";
import { getAuthorColor } from "../utils/colors";
import { toastMessage } from "../utils/errorHelpers";
import { getInitials } from "../utils/text";

const DEFAULT_CHANNELS_SEED = ["general", "design", "engineering", "product"];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

const REACTION_EMOJIS = [
  "\ud83d\udc4d",
  "\u2764\ufe0f",
  "\ud83d\ude04",
  "\ud83c\udf89",
  "\ud83d\udd25",
];

// Attachment embedded in message content as a JSON marker
const ATTACHMENT_MARKER = "\u200b[ATTACHMENT:";

interface EmbeddedAttachment {
  hash: string;
  filename: string;
  mimeType: string;
  size: number;
  url?: string;
}

type ThreadMessage = {
  id: string;
  author: string;
  text: string;
  timestamp: string;
};
type ChatMessage = BackendMessage & {
  reactions: Record<string, string[]>;
  threads: ThreadMessage[];
  _resolvedAttachmentUrl?: string;
  _localAttachment?: EmbeddedAttachment;
};

type PendingFile = { file: File; previewObjectUrl?: string };

function parseAttachment(content: string): {
  text: string;
  attachment: EmbeddedAttachment | null;
} {
  const markerIdx = content.indexOf(ATTACHMENT_MARKER);
  if (markerIdx === -1) return { text: content, attachment: null };
  const jsonStart = markerIdx + ATTACHMENT_MARKER.length;
  const jsonEnd = content.indexOf("]", jsonStart);
  if (jsonEnd === -1) return { text: content, attachment: null };
  try {
    const attachment = JSON.parse(
      content.slice(jsonStart, jsonEnd),
    ) as EmbeddedAttachment;
    const text = content.slice(0, markerIdx).trim();
    return { text, attachment };
  } catch {
    return { text: content, attachment: null };
  }
}

function reactionsToMap(
  arr: Array<{ emoji: string; users: string[] }>,
): Record<string, string[]> {
  const map: Record<string, string[]> = {};
  for (const r of arr) {
    if (r.users.length > 0) map[r.emoji] = r.users;
  }
  return map;
}

const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "msg-1",
    channelId: "general",
    content: "Good morning everyone! Ready to crush Q2? \ud83d\ude80",
    authorName: "Alex Chen",
    timestamp: "9:02 AM",
    edited: false,
    reactions: {},
    threads: [],
  },
  {
    id: "msg-2",
    channelId: "general",
    content:
      "Morning! Just pushed the new auth changes. Can someone review the PR?",
    authorName: "Jordan Lee",
    timestamp: "9:15 AM",
    edited: false,
    reactions: {},
    threads: [],
  },
  {
    id: "msg-3",
    channelId: "general",
    content: "On it! Also, design sync at 2pm today, don't forget \ud83d\udcc5",
    authorName: "Maya Patel",
    timestamp: "9:18 AM",
    edited: false,
    reactions: {},
    threads: [],
  },
  {
    id: "msg-4",
    channelId: "general",
    content:
      "The new dashboard mockups look great. Sharing the Figma link shortly.",
    authorName: "Sam Rivera",
    timestamp: "10:30 AM",
    edited: false,
    reactions: {},
    threads: [],
  },
  {
    id: "msg-5",
    channelId: "general",
    content:
      "Budget tracker is updated for Q2. Check the Sheets file when you get a chance.",
    authorName: "Alex Chen",
    timestamp: "11:45 AM",
    edited: false,
    reactions: {},
    threads: [],
  },
];

// Resolve attachment URL via StorageClient
async function resolveAttachmentUrl(hash: string): Promise<string> {
  try {
    const config = await loadConfig();
    const agent = new HttpAgent({ host: config.backend_host });
    if (config.backend_host?.includes("localhost")) {
      await agent.fetchRootKey().catch(() => null);
    }
    const client = new StorageClient(
      config.bucket_name,
      config.storage_gateway_url,
      config.backend_canister_id,
      config.project_id,
      agent,
    );
    return await client.getDirectURL(hash);
  } catch {
    return "";
  }
}

// Upload file and return hash
async function uploadAttachmentFile(
  file: File,
  onProgress: (pct: number) => void,
): Promise<{ hash: string }> {
  const config = await loadConfig();
  const agent = new HttpAgent({ host: config.backend_host });
  if (config.backend_host?.includes("localhost")) {
    await agent.fetchRootKey().catch(() => null);
  }
  const client = new StorageClient(
    config.bucket_name,
    config.storage_gateway_url,
    config.backend_canister_id,
    config.project_id,
    agent,
  );
  const bytes = new Uint8Array(await file.arrayBuffer());
  return client.putFile(bytes, onProgress);
}

function AttachmentPreviewChip({
  att,
  resolvedUrl,
  compact,
}: {
  att: EmbeddedAttachment;
  resolvedUrl?: string;
  compact?: boolean;
}) {
  const isImage = att.mimeType.startsWith("image/");
  const Icon = getMimeIcon(att.mimeType);
  const [imgLoaded, setImgLoaded] = useState(false);

  if (isImage && resolvedUrl && !compact) {
    return (
      <div className="mt-2 space-y-1">
        <div
          className="relative rounded-md overflow-hidden border border-border"
          style={{ maxWidth: 160, background: MUTED_COLOR }}
        >
          <img
            src={resolvedUrl}
            alt={att.filename}
            onLoad={() => setImgLoaded(true)}
            className="block w-full"
            style={{
              maxWidth: 160,
              maxHeight: 200,
              objectFit: "contain",
              opacity: imgLoaded ? 1 : 0,
              transition: "opacity 0.2s ease",
            }}
          />
          {!imgLoaded && (
            <div
              className="w-40 h-24 rounded-md animate-pulse"
              style={{ background: MUTED_COLOR }}
            />
          )}
        </div>
        {resolvedUrl && (
          <a
            href={resolvedUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={att.filename}
            className="text-[11px] text-primary hover:text-primary/70 transition-colors duration-150 block"
          >
            Download {att.filename}
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="mt-2 flex items-center gap-2 px-2.5 py-2 rounded-md border border-border bg-muted/30 max-w-[240px]">
      <div className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 bg-muted">
        <Icon size={14} className="text-muted-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[12px] font-medium text-foreground truncate">
          {att.filename}
        </div>
        <div className="text-[11px] text-muted-foreground">
          {formatBytes(att.size)}
        </div>
      </div>
      {resolvedUrl && (
        <a
          href={resolvedUrl}
          target="_blank"
          rel="noopener noreferrer"
          download={att.filename}
          className="flex-shrink-0 text-[11px] px-2 py-1 rounded-md text-primary hover:bg-accent transition-colors duration-150 font-medium"
        >
          Download
        </a>
      )}
    </div>
  );
}

function ChatPage() {
  const { canEdit } = useEffectiveRole();
  const { isAdmin } = useRole();
  const { backend: actor, isFetching } = useBackend();
  const isMobile = useIsMobile();
  const toast = useToast();
  const [mobileChannelOpen, setMobileChannelOpen] = useState(false);
  const [channels, setChannels] = useState<string[]>([]);
  const [activeChannel, setActiveChannel] = useState("general");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState("");
  const [threadMsgId, setThreadMsgId] = useState<string | null>(null);
  const [threadInput, setThreadInput] = useState("");
  const [newChannelOpen, setNewChannelOpen] = useState(false);
  const [newChannelName, setNewChannelName] = useState("");
  const [confirmDeleteChannel, setConfirmDeleteChannel] = useState<
    string | null
  >(null);

  // Pagination: how many older messages to show (most recent always at bottom)
  const [msgPageSize, setMsgPageSize] = useState(25);

  // Attachment state
  const [pendingFile, setPendingFile] = useState<PendingFile | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadedReactionsRef = useRef<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messageInputRef = useRef<HTMLInputElement>(null);
  const fileErrorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLoadingRef = useRef(isLoading);
  isLoadingRef.current = isLoading;

  // Focus message input when switching channels (track channel changes via ref to sidestep exhaustive-deps)
  const prevChannelFocusRef = useRef<string | null>(null);
  if (!isLoadingRef.current && prevChannelFocusRef.current !== activeChannel) {
    prevChannelFocusRef.current = activeChannel;
    setTimeout(() => messageInputRef.current?.focus(), 50);
  }

  // Load channels and messages from backend
  useEffect(() => {
    if (!actor || isFetching) return;
    let cancelled = false;
    async function load() {
      try {
        const [backendChannels, backendMessages] = await Promise.all([
          actor!.getChannels(),
          actor!.getChatMessages(),
        ]);
        if (!cancelled) {
          const channelNames =
            backendChannels.length > 0
              ? backendChannels.map((c: Channel) => c.name)
              : DEFAULT_CHANNELS_SEED;
          setChannels(channelNames);
          const baseMessages: BackendMessage[] =
            backendMessages.length > 0 ? backendMessages : SEED_MESSAGES;
          const enriched: ChatMessage[] = await Promise.all(
            baseMessages.map(async (m) => {
              try {
                const [reactionsArr, threadReplies] = await Promise.all([
                  actor!.getReactions(m.id),
                  actor!.getThreadReplies(m.id),
                ]);
                loadedReactionsRef.current.add(m.id);
                const msg: ChatMessage = {
                  ...m,
                  reactions: reactionsToMap(reactionsArr),
                  threads: threadReplies.map((r) => ({
                    id: r.id,
                    author: r.authorName,
                    text: r.content,
                    timestamp: r.timestamp,
                  })),
                };
                // Pre-resolve attachment URLs for messages that have them
                const { attachment } = parseAttachment(m.content);
                if (attachment?.hash) {
                  const url = await resolveAttachmentUrl(attachment.hash).catch(
                    () => "",
                  );
                  if (url) msg._resolvedAttachmentUrl = url;
                }
                return msg;
              } catch {
                return { ...m, reactions: {}, threads: [] } as ChatMessage;
              }
            }),
          );
          if (!cancelled) {
            setMessages(enriched);
            setIsLoading(false);
          }
        }
      } catch (err) {
        toast.error(toastMessage(err, "load chat messages"), {
          category: "polling-chat",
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

  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  // Reset pagination when switching channels — tracked via ref to avoid lint warnings
  const prevChannelRef = useRef(activeChannel);
  if (prevChannelRef.current !== activeChannel) {
    prevChannelRef.current = activeChannel;
    setMsgPageSize(25);
  }

  useEffect(() => {
    if (!actor || isFetching || isLoading) return;
    let cancelled = false;
    async function refreshChannelData() {
      const channelMsgs = messagesRef.current.filter(
        (m) => m.channelId === activeChannel,
      );
      for (const msg of channelMsgs) {
        if (cancelled) break;
        try {
          const [reactionsArr, threadReplies] = await Promise.all([
            actor!.getReactions(msg.id),
            actor!.getThreadReplies(msg.id),
          ]);
          if (!cancelled) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === msg.id
                  ? {
                      ...m,
                      reactions: reactionsToMap(reactionsArr),
                      threads: threadReplies.map((r) => ({
                        id: r.id,
                        author: r.authorName,
                        text: r.content,
                        timestamp: r.timestamp,
                      })),
                    }
                  : m,
              ),
            );
          }
        } catch {
          /* ignore per-message */
        }
      }
    }
    refreshChannelData();
    return () => {
      cancelled = true;
    };
  }, [activeChannel, actor, isFetching, isLoading]);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    if (file.size > MAX_FILE_SIZE) {
      showFileError("File must be 10 MB or less.");
      return;
    }
    const previewObjectUrl = file.type.startsWith("image/")
      ? URL.createObjectURL(file)
      : undefined;
    setPendingFile({ file, previewObjectUrl });
    setFileError(null);
  }

  function showFileError(msg: string) {
    setFileError(msg);
    if (fileErrorTimerRef.current) clearTimeout(fileErrorTimerRef.current);
    fileErrorTimerRef.current = setTimeout(() => setFileError(null), 3000);
  }

  function clearPendingFile() {
    if (pendingFile?.previewObjectUrl)
      URL.revokeObjectURL(pendingFile.previewObjectUrl);
    setPendingFile(null);
    setUploadProgress(null);
  }

  const handleSend = async () => {
    if ((!input.trim() && !pendingFile) || !canEdit || !actor) return;

    const msgId = `msg-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    const finalContent = input.trim();
    let resolvedAttachmentUrl: string | undefined;
    let attachment: EmbeddedAttachment | null = null;

    if (pendingFile) {
      setUploadProgress(0);
      try {
        const { hash } = await uploadAttachmentFile(pendingFile.file, (pct) =>
          setUploadProgress(pct),
        );
        attachment = {
          hash,
          filename: pendingFile.file.name,
          mimeType: pendingFile.file.type,
          size: pendingFile.file.size,
        };
        resolvedAttachmentUrl = await resolveAttachmentUrl(hash).catch(
          () => "",
        );
      } catch (_err) {
        toast.error("Upload failed — please try again.");
        showFileError("Upload failed. Please try again.");
        setUploadProgress(null);
        return;
      }
    }

    if (!finalContent && !attachment) return;

    const msg: ChatMessage = {
      id: msgId,
      channelId: activeChannel,
      content: finalContent,
      authorName: "You",
      timestamp,
      edited: false,
      reactions: {},
      threads: [],
      _resolvedAttachmentUrl: resolvedAttachmentUrl,
      ...(attachment ? { _localAttachment: attachment } : {}),
    };

    setMessages((prev) => [...prev, msg]);
    setInput("");
    clearPendingFile();
    setUploadProgress(null);
    setTimeout(
      () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }),
      50,
    );

    try {
      await actor.sendChatMessage({
        id: msg.id,
        channelId: msg.channelId,
        content: msg.content,
        authorName: msg.authorName,
        timestamp: msg.timestamp,
        edited: false,
      });
      if (attachment) {
        try {
          await actor.setChatMessageAttachment(msg.id, {
            id: msg.id,
            hash: attachment.hash,
            filename: attachment.filename,
            mimeType: attachment.mimeType,
            size: BigInt(attachment.size),
            uploadedAt: BigInt(Date.now()),
          });
        } catch (attErr) {
          toast.error(toastMessage(attErr, "save attachment metadata"));
        }
      }
    } catch (err) {
      toast.error(toastMessage(err, "send message"));
    }
  };

  const toggleReaction = async (msgId: string, emoji: string) => {
    if (!actor) return;
    const msg = messages.find((m) => m.id === msgId);
    if (!msg) return;
    const hasMe = (msg.reactions[emoji] ?? []).includes("You");
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        const current = m.reactions[emoji] ?? [];
        const nextArr = hasMe
          ? current.filter((u) => u !== "You")
          : [...current, "You"];
        const updated = { ...m.reactions, [emoji]: nextArr };
        if (nextArr.length === 0) delete updated[emoji];
        return { ...m, reactions: updated };
      }),
    );
    try {
      if (hasMe) {
        await actor.removeReaction(msgId, emoji);
      } else {
        await actor.addReaction(msgId, emoji);
      }
      const freshReactions = await actor.getReactions(msgId);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, reactions: reactionsToMap(freshReactions) }
            : m,
        ),
      );
    } catch (err) {
      toast.error(toastMessage(err, "update reaction"));
    }
  };

  const startEdit = (msg: ChatMessage) => {
    setEditingMsgId(msg.id);
    setEditDraft(msg.content);
  };
  const cancelEdit = () => {
    setEditingMsgId(null);
    setEditDraft("");
  };

  const saveEdit = async (msgId: string) => {
    if (!editDraft.trim()) return;
    const msg = messages.find((m) => m.id === msgId);
    if (!msg) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId ? { ...m, content: editDraft.trim(), edited: true } : m,
      ),
    );
    setEditingMsgId(null);
    try {
      await actor?.updateChatMessage({
        id: msg.id,
        channelId: msg.channelId,
        content: editDraft.trim(),
        authorName: msg.authorName,
        timestamp: msg.timestamp,
        edited: true,
      });
    } catch (err) {
      toast.error(toastMessage(err, "update message"));
    }
  };

  const deleteMsg = async (msgId: string) => {
    if (threadMsgId === msgId) setThreadMsgId(null);
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
    try {
      await actor?.deleteChatMessage(msgId);
    } catch (err) {
      toast.error(toastMessage(err, "delete message"));
    }
  };

  const openThread = async (msgId: string) => {
    setThreadMsgId(msgId);
    if (!actor) return;
    try {
      const replies = await actor.getThreadReplies(msgId);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? {
                ...m,
                threads: replies.map((r) => ({
                  id: r.id,
                  author: r.authorName,
                  text: r.content,
                  timestamp: r.timestamp,
                })),
              }
            : m,
        ),
      );
    } catch (err) {
      toast.error(toastMessage(err, "load thread replies"));
    }
  };

  const addThreadReply = async (msgId: string) => {
    if (!threadInput.trim() || !canEdit || !actor) return;
    const text = threadInput.trim();
    const optimistic: ThreadMessage = {
      id: `tr-opt-${Date.now()}`,
      author: "You",
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) =>
      prev.map((m) =>
        m.id !== msgId
          ? m
          : { ...m, threads: [...(m.threads ?? []), optimistic] },
      ),
    );
    setThreadInput("");
    try {
      const result = await actor.addThreadReply(msgId, text, "You");
      if (result.__kind__ === "ok") {
        const saved = result.ok;
        setMessages((prev) =>
          prev.map((m) => {
            if (m.id !== msgId) return m;
            return {
              ...m,
              threads: m.threads.map((t) =>
                t.id === optimistic.id
                  ? {
                      id: saved.id,
                      author: saved.authorName,
                      text: saved.content,
                      timestamp: saved.timestamp,
                    }
                  : t,
              ),
            };
          }),
        );
      }
    } catch (err) {
      toast.error(toastMessage(err, "add thread reply"));
    }
  };

  const deleteThreadReply = async (msgId: string, replyId: string) => {
    if (!actor) return;
    setMessages((prev) =>
      prev.map((m) =>
        m.id !== msgId
          ? m
          : { ...m, threads: m.threads.filter((t) => t.id !== replyId) },
      ),
    );
    try {
      await actor.deleteThreadReply(replyId);
    } catch (err) {
      toast.error(toastMessage(err, "delete thread reply"));
    }
  };

  const deleteChannel = async (channelName: string) => {
    setChannels((prev) => prev.filter((c) => c !== channelName));
    if (activeChannel === channelName) {
      const remaining = channels.filter((c) => c !== channelName);
      setActiveChannel(remaining[0] ?? "general");
    }
    setConfirmDeleteChannel(null);
    try {
      const matchedChannel = await actor?.getChannels();
      const ch = matchedChannel?.find((c) => c.name === channelName);
      if (ch) await actor?.deleteChannel(ch.id);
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
      await actor?.createChannel({
        id: `ch-${Date.now()}`,
        name,
        description: "",
      });
    } catch (err) {
      toast.error(toastMessage(err, "create channel"));
    }
  };

  const channelMessages = messages.filter((m) => m.channelId === activeChannel);
  // Show the most recent msgPageSize messages (newest at bottom)
  const totalChannelMsgs = channelMessages.length;
  const visibleMessages = channelMessages.slice(
    Math.max(0, totalChannelMsgs - msgPageSize),
  );
  const hasEarlierMessages = totalChannelMsgs > msgPageSize;
  const threadMsg = threadMsgId
    ? messages.find((m) => m.id === threadMsgId)
    : null;
  const threadPanelOpen = threadMsg != null;

  // Channel sidebar item — shared between mobile and desktop
  const ChannelItem = ({
    ch,
    onSelect,
    showDelete,
  }: { ch: string; onSelect: () => void; showDelete?: boolean }) => {
    const isConfirming = confirmDeleteChannel === ch;
    return (
      <div className="group relative">
        <button
          type="button"
          onClick={onSelect}
          className={cn(
            "relative flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-[13px] transition-colors duration-150 pr-8",
            activeChannel === ch
              ? "text-white"
              : "text-white/50 hover:text-white/80",
          )}
          data-ocid="chat.channel.link"
        >
          {activeChannel === ch && (
            <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r-full bg-primary" />
          )}
          <Hash size={13} className="flex-shrink-0" />
          <span className="truncate flex-1 text-left">{ch}</span>
        </button>
        {showDelete && isAdmin && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setConfirmDeleteChannel(isConfirming ? null : ch);
            }}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center rounded opacity-0 group-hover:opacity-100 transition-opacity duration-150 text-white/30 hover:text-destructive/80 hover:bg-destructive/10"
            title="Delete channel"
            data-ocid="chat.channel.delete_button"
          >
            <Trash2 size={11} />
          </button>
        )}
        {isConfirming && (
          <div
            className="mx-1 mb-1 px-2 py-2 rounded-lg border border-destructive/20 bg-destructive/10"
            style={{ opacity: 1, transition: "opacity 0.15s ease" }}
            data-ocid="chat.channel.delete_confirm"
          >
            <p className="text-[11px] text-destructive/80 mb-1.5 leading-snug">
              Delete #{ch}? All messages will be lost.
            </p>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => deleteChannel(ch)}
                className="flex-1 h-6 text-[11px] font-medium rounded bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors duration-150"
                data-ocid="chat.channel.delete_confirm_button"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDeleteChannel(null)}
                className="h-6 px-2 text-[11px] rounded text-white/40 hover:bg-white/10 transition-colors duration-150"
                data-ocid="chat.channel.delete_cancel_button"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className="h-full flex flex-row"
      style={{ opacity: isLoading ? 0 : 1, transition: "opacity 0.2s ease" }}
    >
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        onChange={handleFileSelect}
        data-ocid="chat.attachment.input"
      />

      {/* Mobile channel overlay — always in DOM on mobile, opacity-only reveal */}
      {isMobile && (
        <div
          className="fixed inset-0 z-30 md:hidden"
          style={{
            opacity: mobileChannelOpen ? 1 : 0,
            pointerEvents: mobileChannelOpen ? "auto" : "none",
            visibility: mobileChannelOpen ? "visible" : "hidden",
            transition: "opacity 0.15s ease",
          }}
          aria-hidden={!mobileChannelOpen}
        >
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: overlay backdrop */}
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileChannelOpen(false)}
            role="presentation"
          />
          <div
            className="absolute left-0 top-0 bottom-0 w-56 flex flex-col border-r"
            style={{
              background: CHAT_PANEL_BG,
              borderColor: CHAT_PANEL_BORDER,
            }}
          >
            <div
              className="px-3 py-4 border-b flex items-center justify-between"
              style={{ borderColor: CHAT_PANEL_BORDER }}
            >
              <div className="text-[11px] font-semibold tracking-widest uppercase text-white/30">
                Channels
              </div>
              <button
                type="button"
                onClick={() => setMobileChannelOpen(false)}
                className="w-6 h-6 flex items-center justify-center rounded text-white/40 hover:bg-white/10 transition-colors duration-150"
              >
                <X size={14} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
              {channels.map((ch) => (
                <ChannelItem
                  key={ch}
                  ch={ch}
                  onSelect={() => {
                    setActiveChannel(ch);
                    setMobileChannelOpen(false);
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Channel list — desktop only */}
      <div
        className="w-52 flex-shrink-0 flex-col border-r hidden md:flex"
        style={{ background: CHAT_PANEL_BG, borderColor: CHAT_PANEL_BORDER }}
      >
        <div
          className="px-3 py-4 border-b"
          style={{ borderColor: CHAT_PANEL_BORDER }}
        >
          <div className="text-[11px] font-semibold tracking-widest uppercase text-white/30">
            Channels
          </div>
        </div>
        <div className="flex-1 overflow-y-auto py-2 px-2 space-y-0.5">
          {channels.map((ch) => (
            <ChannelItem
              key={ch}
              ch={ch}
              onSelect={() => setActiveChannel(ch)}
              showDelete
            />
          ))}
        </div>
        {canEdit && (
          <div
            className="p-2 border-t"
            style={{ borderColor: CHAT_PANEL_BORDER }}
          >
            {/* New channel form — always reserves space, opacity-only reveal */}
            <div
              style={{
                height: "40px",
                opacity: newChannelOpen ? 1 : 0,
                pointerEvents: newChannelOpen ? "auto" : "none",
                visibility: newChannelOpen ? "visible" : "hidden",
                transition: "opacity 0.2s ease",
              }}
              className="mb-1"
            >
              <div className="flex items-center gap-1">
                <input
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addChannel();
                    if (e.key === "Escape") {
                      setNewChannelOpen(false);
                      setNewChannelName("");
                    }
                  }}
                  placeholder="channel-name"
                  className="flex-1 h-7 px-2 rounded text-[12px] bg-background outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 text-foreground"
                  data-ocid="chat.new_channel.input"
                />
                <button
                  type="button"
                  onClick={addChannel}
                  className="w-7 h-7 flex items-center justify-center rounded bg-primary text-primary-foreground transition-colors duration-150"
                  data-ocid="chat.new_channel.confirm"
                >
                  <Check size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNewChannelOpen(false);
                    setNewChannelName("");
                  }}
                  className="w-7 h-7 flex items-center justify-center rounded text-white/40 hover:bg-white/10 transition-colors duration-150"
                  data-ocid="chat.new_channel.cancel"
                >
                  <X size={12} />
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setNewChannelOpen((v) => !v)}
              className="flex items-center gap-2 w-full px-2 py-1.5 rounded-lg text-[12px] text-white/30 hover:bg-white/10 hover:text-white/50 transition-colors duration-150"
              data-ocid="chat.new_channel.button"
            >
              <Plus size={13} />
              New Channel
            </button>
          </div>
        )}
      </div>

      {/* Message area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-2 px-5 py-3.5 border-b border-border bg-card">
          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileChannelOpen(true)}
              className="w-8 h-8 flex items-center justify-center rounded-lg text-muted-foreground hover:bg-muted mr-1 transition-colors duration-150"
              aria-label="Show channels"
              data-ocid="chat.mobile_channels.button"
            >
              <Menu size={16} />
            </button>
          )}
          <Hash size={15} className="text-muted-foreground" />
          <span className="font-semibold text-[14px] text-foreground">
            {activeChannel}
          </span>
          {threadPanelOpen && (
            <span className="ml-auto text-xs text-muted-foreground font-medium">
              Thread open
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-1 bg-background">
          {channelMessages.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center h-full text-center"
              data-ocid="chat.messages.empty_state"
            >
              <Hash size={28} className="text-muted-foreground/20 mb-3" />
              <p className="text-[13px] text-muted-foreground">
                No messages yet in #{activeChannel}
              </p>
              <p className="text-[12px] text-muted-foreground/60 mt-1">
                Be the first to say something!
              </p>
            </div>
          ) : (
            <>
              {/* Load earlier messages button — at the top */}
              {hasEarlierMessages && (
                <div className="flex justify-center pb-3">
                  <button
                    type="button"
                    onClick={() => setMsgPageSize((v) => v + 25)}
                    className="h-8 px-4 rounded-full border border-border text-[12px] font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                    aria-label="Load earlier messages"
                    data-ocid="chat.load_earlier"
                  >
                    Load earlier messages ({totalChannelMsgs - msgPageSize}{" "}
                    older)
                  </button>
                </div>
              )}
              {visibleMessages.map((msg, idx) => {
                const color = getAuthorColor(msg.authorName);
                const isMe = msg.authorName === "You";
                const showHeader =
                  idx === 0 ||
                  visibleMessages[idx - 1].authorName !== msg.authorName;
                const isEditing = editingMsgId === msg.id;
                const reactionEntries = Object.entries(msg.reactions).filter(
                  ([, users]) => users.length > 0,
                );
                const threadCount = msg.threads?.length ?? 0;
                const { text: displayText, attachment: parsedAttachment } =
                  parseAttachment(msg.content);
                const attachment =
                  parsedAttachment ?? msg._localAttachment ?? null;

                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "group relative flex gap-2.5 px-2 py-1 rounded-lg hover:bg-muted/50 transition-colors duration-150",
                      isMe && "flex-row-reverse",
                      showHeader ? "mt-3" : "mt-0",
                    )}
                    data-ocid={`chat.message.item.${idx + 1}`}
                  >
                    {showHeader ? (
                      <div
                        className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[11px] font-semibold mt-0.5"
                        style={{ background: color }}
                      >
                        {getInitials(msg.authorName)}
                      </div>
                    ) : (
                      <div className="w-7 flex-shrink-0" />
                    )}

                    <div className="max-w-[72%] min-w-0">
                      {showHeader && (
                        <div
                          className={cn(
                            "flex items-baseline gap-2 mb-0.5",
                            isMe && "flex-row-reverse",
                          )}
                        >
                          <span className="text-[12px] font-semibold text-foreground">
                            {msg.authorName}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {msg.timestamp}
                          </span>
                        </div>
                      )}

                      {/* Edit mode / view mode — opacity fade only */}
                      <div
                        style={{ opacity: 1, transition: "opacity 0.2s ease" }}
                      >
                        {isEditing ? (
                          <div className="space-y-1.5">
                            <textarea
                              value={editDraft}
                              onChange={(e) => setEditDraft(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                  e.preventDefault();
                                  saveEdit(msg.id);
                                } else if (e.key === "Escape") cancelEdit();
                              }}
                              className="w-full text-[13px] px-3 py-2 rounded-xl border border-primary outline-none resize-none leading-relaxed bg-background text-foreground focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                              style={{ minHeight: "60px" }}
                              // biome-ignore lint/a11y/noAutofocus: intentional focus on edit
                              autoFocus
                              data-ocid="chat.edit.textarea"
                            />
                            <div
                              className={cn(
                                "flex gap-2",
                                isMe && "flex-row-reverse",
                              )}
                            >
                              <button
                                type="button"
                                onClick={() => saveEdit(msg.id)}
                                className="text-[11px] px-2.5 py-1 rounded-lg font-medium text-primary-foreground bg-primary hover:bg-primary/90 transition-colors duration-150"
                                data-ocid="chat.edit.save_button"
                              >
                                Save
                              </button>
                              <button
                                type="button"
                                onClick={cancelEdit}
                                className="text-[11px] px-2.5 py-1 rounded-lg font-medium text-muted-foreground border border-border hover:bg-muted transition-colors duration-150"
                                data-ocid="chat.edit.cancel_button"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div>
                            {(displayText || !attachment) && (
                              <div
                                className={cn(
                                  "text-[13px] px-3 py-2 leading-relaxed text-foreground",
                                  isMe
                                    ? "bg-primary/10 rounded-[14px_14px_4px_14px]"
                                    : "bg-muted/40 rounded-[4px_14px_14px_14px]",
                                )}
                              >
                                {displayText}
                                {msg.edited && (
                                  <span className="ml-1 text-[10px] text-muted-foreground italic">
                                    [Edited]
                                  </span>
                                )}
                              </div>
                            )}
                            {attachment && (
                              <AttachmentPreviewChip
                                att={attachment}
                                resolvedUrl={msg._resolvedAttachmentUrl}
                              />
                            )}
                          </div>
                        )}
                      </div>

                      {reactionEntries.length > 0 && (
                        <div
                          className={cn(
                            "flex flex-wrap gap-1 mt-1",
                            isMe && "justify-end",
                          )}
                        >
                          {reactionEntries.map(([emoji, users]) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => toggleReaction(msg.id, emoji)}
                              className={cn(
                                "flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[11px] border transition-colors duration-150",
                                users.includes("You")
                                  ? "bg-primary/10 border-primary/30 text-primary"
                                  : "bg-muted/40 border-border text-muted-foreground",
                              )}
                              data-ocid="chat.reaction.toggle"
                            >
                              <span>{emoji}</span>
                              <span className="font-medium">
                                {users.length}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}

                      {threadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => openThread(msg.id)}
                          className="flex items-center gap-1 mt-1 text-xs text-primary hover:text-primary/70 transition-colors duration-150"
                          data-ocid="chat.thread.count"
                        >
                          <Hash size={10} />
                          {threadCount}{" "}
                          {threadCount === 1 ? "reply" : "replies"}
                        </button>
                      )}
                    </div>

                    {!isEditing && (
                      <div
                        className={cn(
                          "absolute top-1 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150 z-10",
                          isMe ? "left-2" : "right-2",
                        )}
                      >
                        <div className="flex items-center gap-0.5 px-1.5 py-1 rounded-lg border border-border shadow-sm bg-card">
                          {REACTION_EMOJIS.map((emoji) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => toggleReaction(msg.id, emoji)}
                              className="w-6 h-6 flex items-center justify-center rounded text-[13px] hover:bg-muted transition-colors duration-150"
                              title={`React with ${emoji}`}
                              data-ocid="chat.reaction.button"
                            >
                              {emoji}
                            </button>
                          ))}
                          <div className="w-px h-4 mx-0.5 bg-border" />
                          <button
                            type="button"
                            onClick={() =>
                              threadMsgId === msg.id
                                ? setThreadMsgId(null)
                                : openThread(msg.id)
                            }
                            className="w-6 h-6 flex items-center justify-center rounded text-[10px] font-bold text-muted-foreground hover:bg-muted hover:text-primary transition-colors duration-150"
                            title="Reply in thread"
                            data-ocid="chat.thread.reply_button"
                          >
                            #
                          </button>
                          {isMe && canEdit && (
                            <>
                              <div className="w-px h-4 mx-0.5 bg-border" />
                              <button
                                type="button"
                                onClick={() => startEdit(msg)}
                                className="w-6 h-6 flex items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground transition-colors duration-150"
                                title="Edit message"
                                data-ocid="chat.message.edit_button"
                              >
                                <Pencil size={11} />
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteMsg(msg.id)}
                                className="w-6 h-6 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-colors duration-150"
                                title="Delete message"
                                data-ocid="chat.message.delete_button"
                              >
                                <Trash2 size={11} />
                              </button>
                            </>
                          )}
                          {!isMe && canEdit && isAdmin && (
                            <>
                              <div className="w-px h-4 mx-0.5 bg-border" />
                              <button
                                type="button"
                                onClick={() => deleteMsg(msg.id)}
                                className="w-6 h-6 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-colors duration-150"
                                title="Delete message (admin)"
                                data-ocid="chat.message.admin_delete_button"
                              >
                                <Trash2 size={11} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
          <div ref={messagesEndRef} />
        </div>

        {canEdit ? (
          <div className="border-t border-border bg-card">
            {/* Pending attachment preview — reserved height, opacity reveal */}
            <div
              style={{
                height: "60px",
                overflow: "hidden",
                opacity: pendingFile ? 1 : 0,
                pointerEvents: pendingFile ? "auto" : "none",
                transition: "opacity 0.2s ease",
              }}
            >
              {pendingFile && (
                <div className="px-4 pt-3 flex items-start gap-2">
                  {pendingFile.previewObjectUrl ? (
                    <div className="w-10 h-10 rounded-md overflow-hidden flex-shrink-0 border border-border">
                      <img
                        src={pendingFile.previewObjectUrl}
                        alt={pendingFile.file.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0 bg-muted">
                      {(() => {
                        const Icon = getMimeIcon(pendingFile.file.type);
                        return (
                          <Icon size={16} className="text-muted-foreground" />
                        );
                      })()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-medium text-foreground truncate">
                      {pendingFile.file.name}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-[11px] text-muted-foreground">
                        {formatBytes(pendingFile.file.size)}
                      </span>
                      {uploadProgress !== null && (
                        <div className="flex items-center gap-1.5">
                          <div className="w-20 h-1 rounded-full overflow-hidden bg-muted">
                            <div
                              className="h-full rounded-full bg-primary"
                              style={{ width: `${uploadProgress}%` }}
                            />
                          </div>
                          <span className="text-[11px] text-muted-foreground">
                            {Math.round(uploadProgress)}%
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearPendingFile}
                    className="w-5 h-5 flex items-center justify-center rounded text-muted-foreground hover:bg-muted transition-colors duration-150 flex-shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Remove attachment"
                    data-ocid="chat.attachment.cancel"
                    disabled={uploadProgress !== null && uploadProgress < 100}
                  >
                    <X size={11} />
                  </button>
                </div>
              )}
            </div>

            {/* Inline error — reserved height, opacity reveal */}
            <div
              style={{
                height: "24px",
                overflow: "hidden",
                opacity: fileError ? 1 : 0,
                pointerEvents: fileError ? "auto" : "none",
                transition: "opacity 0.15s ease",
              }}
            >
              {fileError && (
                <div
                  className="px-4 text-[11px] text-destructive pt-1"
                  data-ocid="chat.attachment.error"
                >
                  {fileError}
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="p-4">
              <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-input focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 bg-background">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={!!pendingFile || uploadProgress !== null}
                  className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded transition-colors duration-150 disabled:opacity-0 text-muted-foreground hover:text-foreground hover:bg-muted"
                  title="Attach a file"
                  aria-label="Attach a file"
                  data-ocid="chat.attachment.button"
                  style={{ pointerEvents: pendingFile ? "none" : "auto" }}
                >
                  <Paperclip size={14} />
                </button>
                <input
                  ref={messageInputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={`Message #${activeChannel}\u2026`}
                  className="flex-1 bg-transparent text-[13px] text-foreground placeholder:text-muted-foreground outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                  aria-label={`Message #${activeChannel}`}
                  data-ocid="chat.message.input"
                />
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!input.trim() && !pendingFile}
                  className="w-7 h-7 rounded-lg flex items-center justify-center bg-primary text-primary-foreground transition-colors duration-150 disabled:opacity-30"
                  aria-label="Send message"
                  data-ocid="chat.send.button"
                >
                  <Send size={12} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 border-t border-border bg-card">
            <div
              className="h-10 px-4 rounded-xl flex items-center text-[12px] text-muted-foreground italic border border-border bg-muted/30"
              data-ocid="chat.readonly.banner"
            >
              You have read-only access to this channel.
            </div>
          </div>
        )}
      </div>

      {/* Thread panel — width always reserved; opacity controls visibility */}
      <div
        className={cn(
          "flex-shrink-0 border-l border-border flex flex-col",
          isMobile && threadPanelOpen ? "absolute inset-0 z-20" : "",
        )}
        style={{
          width: isMobile ? "100%" : "300px",
          background: "var(--card)",
          opacity: threadPanelOpen ? 1 : 0,
          pointerEvents: threadPanelOpen ? "auto" : "none",
          visibility: threadPanelOpen ? "visible" : "hidden",
          transition: "opacity 0.2s ease",
        }}
        data-ocid="chat.thread.panel"
      >
        {threadMsg && (
          <>
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-border flex-shrink-0">
              <span className="font-semibold text-[13px] text-foreground">
                Thread
              </span>
              <button
                type="button"
                onClick={() => setThreadMsgId(null)}
                className="w-6 h-6 flex items-center justify-center rounded text-muted-foreground hover:bg-muted transition-colors duration-150"
                aria-label="Close thread"
                data-ocid="chat.thread.close"
              >
                <X size={13} />
              </button>
            </div>

            {/* Parent message summary */}
            <div className="px-4 py-3 border-b border-border bg-muted/20 flex-shrink-0">
              <div className="flex items-center gap-2 mb-1">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-semibold flex-shrink-0"
                  style={{ background: getAuthorColor(threadMsg.authorName) }}
                >
                  {getInitials(threadMsg.authorName)}
                </div>
                <span className="text-[12px] font-semibold text-foreground">
                  {threadMsg.authorName}
                </span>
                <span className="text-xs text-muted-foreground">
                  {threadMsg.timestamp}
                </span>
              </div>
              <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-3">
                {parseAttachment(threadMsg.content).text || "(attachment)"}
              </p>
            </div>

            {/* Replies */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {(threadMsg.threads ?? []).length === 0 ? (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <Hash size={20} className="text-muted-foreground/20 mb-2" />
                  <p className="text-[12px] text-muted-foreground">
                    No replies yet
                  </p>
                </div>
              ) : (
                (threadMsg.threads ?? []).map((reply) => (
                  <div key={reply.id} className="flex gap-2 group">
                    <div
                      className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-semibold"
                      style={{ background: getAuthorColor(reply.author) }}
                    >
                      {getInitials(reply.author)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[12px] font-semibold text-foreground">
                          {reply.author}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {reply.timestamp}
                        </span>
                        {reply.author === "You" && canEdit && (
                          <button
                            type="button"
                            onClick={() =>
                              deleteThreadReply(threadMsg.id, reply.id)
                            }
                            className="ml-auto opacity-0 group-hover:opacity-100 w-5 h-5 flex items-center justify-center rounded text-destructive/60 hover:bg-destructive/10 hover:text-destructive transition-opacity duration-150"
                            title="Delete reply"
                            data-ocid="chat.thread.delete_reply"
                          >
                            <Trash2 size={10} />
                          </button>
                        )}
                      </div>
                      <div className="text-[12px] text-foreground leading-relaxed mt-0.5 bg-muted/40 rounded-lg px-2.5 py-1.5">
                        {reply.text}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Reply input */}
            {canEdit && (
              <div className="p-3 border-t border-border flex-shrink-0">
                <div className="flex gap-2">
                  <input
                    value={threadInput}
                    onChange={(e) => setThreadInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") addThreadReply(threadMsg.id);
                    }}
                    placeholder="Reply in thread\u2026"
                    className="flex-1 h-8 px-3 rounded-lg border border-input text-[12px] bg-background text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    data-ocid="chat.thread.input"
                  />
                  <button
                    type="button"
                    onClick={() => addThreadReply(threadMsg.id)}
                    disabled={!threadInput.trim()}
                    className="w-8 h-8 rounded-lg flex items-center justify-center bg-primary text-primary-foreground transition-colors duration-150 disabled:opacity-30"
                    data-ocid="chat.thread.send_button"
                  >
                    <Send size={11} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default memo(ChatPage);
