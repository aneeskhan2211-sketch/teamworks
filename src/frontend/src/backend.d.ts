import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Sheet {
    id: string;
    title: string;
    rows: Array<Array<string>>;
    updatedAt: string;
    projectId: string;
}
export interface Slide {
    id: string;
    title: string;
    body: string;
}
export interface AuditLog {
    id: string;
    action: string;
    actorName: string;
    resourceTitle: string;
    resourceId: string;
    actorId: string;
    resourceType: string;
    timestamp: bigint;
    details: string;
}
export interface ChatMessageReaction {
    id: string;
    messageId: string;
    emoji: string;
    users: Array<string>;
}
export interface User {
    id: string;
    workspaceRole: TeamRole;
    displayName: string;
    createdAt: bigint;
    email: string;
}
export interface DocumentVersion {
    id: string;
    title: string;
    content: string;
    wordCount: bigint;
    timestamp: string;
    docId: string;
}
export interface Task {
    id: string;
    status: string;
    assignee: string;
    title: string;
    labels: Array<string>;
    dueDate: string;
    description: string;
    boardId: string;
    projectId: string;
    priority: string;
    subtasks: Array<Subtask>;
}
export interface Document {
    id: string;
    title: string;
    content: string;
    authorName: string;
    updatedAt: string;
    projectId: string;
    attachments: Array<Attachment>;
}
export interface Channel {
    id: string;
    name: string;
    description: string;
}
export interface Presentation {
    id: string;
    title: string;
    slides: Array<Slide>;
    updatedAt: string;
    projectId: string;
}
export interface ThreadReply {
    id: string;
    content: string;
    messageId: string;
    authorName: string;
    timestamp: string;
}
export interface Subtask {
    id: string;
    title: string;
    done: boolean;
}
export interface CalendarEvent {
    id: string;
    startTime: string;
    title: string;
    endDate?: string;
    endTime: string;
    reminder: string;
    allDay: boolean;
    date: string;
    color: string;
    recurring: string;
    creatorUserId: string;
    description: string;
    projectId: string;
}
export interface Attachment {
    id: string;
    hash: string;
    size: bigint;
    mimeType: string;
    filename: string;
    uploadedAt: bigint;
}
export interface ChatMessage {
    id: string;
    content: string;
    channelId: string;
    edited: boolean;
    authorName: string;
    timestamp: string;
    attachment?: Attachment;
}
export interface DocumentComment {
    id: string;
    text: string;
    author: string;
    timestamp: string;
    docId: string;
}
export interface Project {
    id: string;
    name: string;
    color: string;
    dueDate: string;
    description: string;
    progress: bigint;
}
export interface Note {
    id: string;
    title: string;
    content: string;
    tags: Array<string>;
    updatedAt: string;
    pinned: boolean;
    projectId: string;
    category: string;
    archived: boolean;
}
export enum TeamRole {
    member = "member",
    admin = "admin",
    owner = "owner",
    viewer = "viewer"
}
export interface backendInterface {
    addDocComment(docId: string, author: string, text: string): Promise<{
        __kind__: "ok";
        ok: DocumentComment;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addDocumentAttachment(docId: string, attachment: Attachment): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addReaction(messageId: string, emoji: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addThreadReply(messageId: string, content: string, authorName: string): Promise<{
        __kind__: "ok";
        ok: ThreadReply;
    } | {
        __kind__: "err";
        err: string;
    }>;
    calculateProjectProgress(projectId: string): Promise<bigint>;
    createCalendarEvent(e: CalendarEvent): Promise<void>;
    createChannel(c: Channel): Promise<void>;
    createDocument(d: Document): Promise<void>;
    createInvite(email: string, invitedByName: string): Promise<{
        token: string;
        expiresAt: bigint;
    }>;
    createNote(n: Note): Promise<void>;
    createPresentation(p: Presentation): Promise<void>;
    createProject(p: Project): Promise<void>;
    createSheet(s: Sheet): Promise<void>;
    createTask(t: Task): Promise<void>;
    deleteCalendarEvent(id: string): Promise<void>;
    deleteChannel(id: string): Promise<void>;
    deleteChatMessage(id: string): Promise<void>;
    deleteDocComment(commentId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    deleteDocument(id: string): Promise<void>;
    deleteNote(id: string): Promise<void>;
    deletePresentation(id: string): Promise<void>;
    deleteProject(id: string): Promise<void>;
    deleteSheet(id: string): Promise<void>;
    deleteTask(id: string): Promise<void>;
    deleteThreadReply(replyId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAuditLog(limit: bigint, offset: bigint): Promise<Array<AuditLog>>;
    getCalendarEvents(): Promise<Array<CalendarEvent>>;
    getChannels(): Promise<Array<Channel>>;
    getChatMessages(): Promise<Array<ChatMessage>>;
    getDocComments(docId: string): Promise<Array<DocumentComment>>;
    getDocVersions(docId: string): Promise<Array<DocumentVersion>>;
    getDocuments(): Promise<Array<Document>>;
    getNotes(): Promise<Array<Note>>;
    getPresentations(): Promise<Array<Presentation>>;
    getProjectRoles(projectId: string): Promise<Array<{
        userId: string;
        role: string;
    }>>;
    getProjects(): Promise<Array<Project>>;
    getReactions(messageId: string): Promise<Array<ChatMessageReaction>>;
    getSheets(): Promise<Array<Sheet>>;
    getTasks(): Promise<Array<Task>>;
    getThreadReplies(messageId: string): Promise<Array<ThreadReply>>;
    getWorkspaceMembers(): Promise<Array<User>>;
    getWorkspaceName(): Promise<string>;
    getWorkspaceSettings(): Promise<{
        taskSortBy: string;
    }>;
    initializeWorkspace(name: string): Promise<void>;
    isWorkspaceInitialized(): Promise<boolean>;
    joinWorkspace(token: string, displayName: string, email: string): Promise<{
        ok: boolean;
        userId: string;
        role: string;
    }>;
    registerWorkspaceOwner(displayName: string, email: string): Promise<{
        userId: string;
    }>;
    removeDocumentAttachment(docId: string, attachmentId: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    removeReaction(messageId: string, emoji: string): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    restoreDocVersion(versionId: string): Promise<{
        __kind__: "ok";
        ok: DocumentVersion;
    } | {
        __kind__: "err";
        err: string;
    }>;
    saveDocVersion(docId: string, content: string, title: string, wordCount: bigint): Promise<{
        __kind__: "ok";
        ok: DocumentVersion;
    } | {
        __kind__: "err";
        err: string;
    }>;
    searchWorkspace(searchTerm: string): Promise<{
        tasks: Array<Task>;
        documents: Array<Document>;
        chatMessages: Array<ChatMessage>;
        presentations: Array<Presentation>;
        events: Array<CalendarEvent>;
        notes: Array<Note>;
    }>;
    sendChatMessage(m: ChatMessage): Promise<void>;
    setChatMessageAttachment(messageId: string, attachment: Attachment): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    setProjectRole(projectId: string, userId: string, role: string): Promise<void>;
    setUserWorkspaceRole(userId: string, role: string): Promise<void>;
    setWorkspaceName(name: string): Promise<void>;
    updateCalendarEvent(e: CalendarEvent): Promise<void>;
    updateChatMessage(m: ChatMessage): Promise<void>;
    updateDocument(d: Document): Promise<void>;
    updateNote(n: Note): Promise<void>;
    updatePresentation(p: Presentation): Promise<void>;
    updateProject(p: Project): Promise<void>;
    updateSheet(s: Sheet): Promise<void>;
    updateTask(t: Task): Promise<void>;
    updateWorkspaceSettings(sortBy: string): Promise<void>;
    validateInviteToken(token: string): Promise<{
        ok: boolean;
        expiresAt: bigint;
        role: string;
        email: string;
    }>;
}
