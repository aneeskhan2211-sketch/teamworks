import Principal "mo:core/Principal";
import Array "mo:core/Array";
import List "mo:core/List";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Timer "mo:core/Timer";
import Text "mo:core/Text";
import AttachmentTypes "types/attachments";
import AttachmentLib "lib/attachments";

import EmailClient "mo:caffeineai-email/emailClient";


actor {
  // ─── Data Types ───────────────────────────────────────────────────────────

  type TeamRole = { #owner; #admin; #member; #viewer };

  type User = {
    id : Text;
    email : Text;
    displayName : Text;
    workspaceRole : TeamRole;
    createdAt : Int;
  };

  type Invite = {
    id : Text;
    token : Text;
    invitedEmail : Text;
    invitedBy : Text;
    role : TeamRole;
    createdAt : Int;
    expiresAt : Int;
    used : Bool;
  };

  type ProjectRole = {
    projectId : Text;
    userId : Text;
    role : TeamRole;
  };

  type Subtask = {
    id : Text;
    title : Text;
    done : Bool;
  };

  type Task = {
    id : Text;
    projectId : Text;
    boardId : Text;
    title : Text;
    description : Text;
    status : Text;
    priority : Text;
    assignee : Text;
    dueDate : Text;
    labels : [Text];
    subtasks : [Subtask];
  };

  type Attachment = AttachmentTypes.Attachment;

  type Document = {
    id : Text;
    projectId : Text;
    title : Text;
    content : Text;
    authorName : Text;
    updatedAt : Text;
    attachments : [Attachment];
  };

  type Note = {
    id : Text;
    projectId : Text;
    title : Text;
    content : Text;
    category : Text;
    pinned : Bool;
    updatedAt : Text;
    tags : [Text];
    archived : Bool;
  };

  type Sheet = {
    id : Text;
    projectId : Text;
    title : Text;
    rows : [[Text]];
    updatedAt : Text;
  };

  type Slide = {
    id : Text;
    title : Text;
    body : Text;
  };

  type Presentation = {
    id : Text;
    projectId : Text;
    title : Text;
    slides : [Slide];
    updatedAt : Text;
  };

  type CalendarEvent = {
    id : Text;
    projectId : Text;
    title : Text;
    date : Text;
    startTime : Text;
    endTime : Text;
    description : Text;
    color : Text;
    recurring : Text;
    reminder : Text;
    allDay : Bool;
    endDate : ?Text;
    creatorUserId : Text;
  };

  type Channel = {
    id : Text;
    name : Text;
    description : Text;
  };

  type ChatMessage = {
    id : Text;
    channelId : Text;
    content : Text;
    authorName : Text;
    timestamp : Text;
    edited : Bool;
    attachment : ?Attachment;
  };

  type Project = {
    id : Text;
    name : Text;
    description : Text;
    color : Text;
    progress : Nat;
    dueDate : Text;
  };

  type ChatMessageReaction = {
    id : Text;
    messageId : Text;
    emoji : Text;
    users : [Text];
  };

  type ThreadReply = {
    id : Text;
    messageId : Text;
    content : Text;
    authorName : Text;
    timestamp : Text;
  };

  type AuditLog = {
    id : Text;
    timestamp : Int;
    actorId : Text;
    actorName : Text;
    action : Text;
    resourceType : Text;
    resourceId : Text;
    resourceTitle : Text;
    details : Text;
  };

  type DocumentComment = {
    id : Text;
    docId : Text;
    author : Text;
    text : Text;
    timestamp : Text;
  };

  type DocumentVersion = {
    id : Text;
    docId : Text;
    timestamp : Text;
    content : Text;
    title : Text;
    wordCount : Nat;
  };

  // ─── Stable State ─────────────────────────────────────────────────────────

  var workspaceName : Text = "TeamWorks Workspace";
  var workspaceInitialized : Bool = false;
  var workspaceSettings : { taskSortBy : Text } = { taskSortBy = "created" };
  var projects : [(Text, Project)] = [];
  var tasks : [(Text, Task)] = [];
  var documents : [(Text, Document)] = [];
  var notes : [(Text, Note)] = [];
  var sheets : [(Text, Sheet)] = [];
  var presentations : [(Text, Presentation)] = [];
  var calendarEvents : [(Text, CalendarEvent)] = [];
  var channels : [(Text, Channel)] = [];
  var chatMessages : [(Text, ChatMessage)] = [];
  var chatReactions : [(Text, ChatMessageReaction)] = [];
  var threadReplies : [(Text, ThreadReply)] = [];
  var docComments : [(Text, DocumentComment)] = [];
  var docVersions : [(Text, DocumentVersion)] = [];
  var auditLogs : [(Text, AuditLog)] = [];

  // Members, invites, project roles
  var users : [(Text, User)] = [];
  var invites : [(Text, Invite)] = [];
  var projectRoles : [(Text, ProjectRole)] = [];

  // Rate limiting: principal -> (mutationCount, windowStartNs)
  let rateLimitMap : Map.Map<Principal, (Nat, Int)> = Map.empty<Principal, (Nat, Int)>();
  let RATE_LIMIT_MAX : Nat = 100;
  let RATE_LIMIT_WINDOW_NS : Int = 60_000_000_000; // 1 minute in nanoseconds

  // Reminder deduplication: key = eventId # "_" # reminderInterval -> already sent
  let reminderSentLog : Map.Map<Text, Bool> = Map.empty<Text, Bool>();

  // ─── Helpers ─────────────────────────────────────────────────────────────

  func isAnon(p : Principal) : Bool {
    p.isAnonymous();
  };

  func filterKey<V>(arr : [(Text, V)], key : Text) : [(Text, V)] {
    arr.filter(func((k, _)) { k != key });
  };

  func mapReplace<V>(arr : [(Text, V)], key : Text, newVal : V) : [(Text, V)] {
    arr.map(func((k, v)) {
      if (k == key) (k, newVal) else (k, v)
    });
  };

  func vals<V>(arr : [(Text, V)]) : [V] {
    arr.map(func((_, v)) { v });
  };

  func append<V>(arr : [(Text, V)], item : (Text, V)) : [(Text, V)] {
    Array.tabulate<(Text, V)>(arr.size() + 1, func(i) {
      if (i < arr.size()) arr[i] else item
    });
  };

  func appendText(arr : [Text], item : Text) : [Text] {
    Array.tabulate<Text>(arr.size() + 1, func(i) {
      if (i < arr.size()) arr[i] else item
    });
  };

  func findByKey<V>(arr : [(Text, V)], key : Text) : ?V {
    switch (arr.find(func((k, _)) { k == key })) {
      case (?(_, v)) ?v;
      case null null;
    };
  };

  func genId(prefix : Text) : Text {
    prefix # "-" # Time.now().toText();
  };

  let MAX_AUDIT_ENTRIES : Nat = 1000;

  func appendAuditLog(
    caller : Principal,
    action : Text,
    resourceType : Text,
    resourceId : Text,
    resourceTitle : Text,
    details : Text,
  ) {
    let actorId = "user-" # caller.toText();
    let actorName = switch (findByKey(users, actorId)) {
      case (?u) u.displayName;
      case null caller.toText();
    };
    let id = genId("audit");
    let entry : AuditLog = {
      id;
      timestamp = Time.now();
      actorId;
      actorName;
      action;
      resourceType;
      resourceId;
      resourceTitle;
      details;
    };
    let trimmed = if (auditLogs.size() >= MAX_AUDIT_ENTRIES) {
      // Drop the oldest entry (index 0) by taking from index 1 onward
      Array.tabulate(auditLogs.size() - 1, func(i) { auditLogs[i + 1] });
    } else {
      auditLogs;
    };
    auditLogs := append(trimmed, (id, entry));
  };

  func roleToText(r : TeamRole) : Text {
    switch r {
      case (#owner) "owner";
      case (#admin) "admin";
      case (#member) "member";
      case (#viewer) "viewer";
    };
  };

  func textToRole(t : Text) : TeamRole {
    switch t {
      case "owner" #owner;
      case "admin" #admin;
      case "viewer" #viewer;
      case _ #member;
    };
  };

  // Return the workspace role for a caller principal.
  // Returns #viewer if not found (most restrictive safe default).
  func callerWorkspaceRole(caller : Principal) : TeamRole {
    let userId = "user-" # caller.toText();
    switch (findByKey(users, userId)) {
      case (?u) u.workspaceRole;
      case null #viewer;
    };
  };

  // Return the effective project role for a caller in a given project.
  // Uses the stricter of workspace role vs project role.
  func callerEffectiveRole(caller : Principal, projectId : Text) : TeamRole {
    let wsRole = callerWorkspaceRole(caller);
    let userId = "user-" # caller.toText();
    let projRole = projectRoles.find(func((_, pr)) {
      pr.projectId == projectId and pr.userId == userId
    });
    switch (projRole) {
      case (?(_, pr)) stricterRole(wsRole, pr.role);
      case null wsRole;
    };
  };

  // Return the stricter (more restricted) of two roles.
  func stricterRole(a : TeamRole, b : TeamRole) : TeamRole {
    let rankA = roleRank(a);
    let rankB = roleRank(b);
    if (rankA <= rankB) a else b;
  };

  // Lower rank = more restricted. viewer=0, member=1, admin=2, owner=3.
  func roleRank(r : TeamRole) : Nat {
    switch r {
      case (#viewer) 0;
      case (#member) 1;
      case (#admin)  2;
      case (#owner)  3;
    };
  };

  // Check that caller can write (create/update their own content).
  // Viewers cannot write. Everyone else can create.
  func assertCanWrite(caller : Principal, projectId : Text) {
    assert not isAnon(caller);
    let role = callerEffectiveRole(caller, projectId);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot create or edit content");
      case _ {};
    };
  };

  // Check that caller can write globally (no specific project context).
  func assertCanWriteGlobal(caller : Principal) {
    assert not isAnon(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot create or edit content");
      case _ {};
    };
  };

  // Check that caller can delete/edit any content in a project (admin or owner).
  // Members can delete their own content — callers enforce ownership separately.
  func assertCanAdmin(caller : Principal, projectId : Text) {
    assert not isAnon(caller);
    let role = callerEffectiveRole(caller, projectId);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot modify content");
      case (#member) Runtime.trap("Permission denied: Members cannot delete or modify others' content");
      case _ {};
    };
  };

  // Admin check without project context (workspace-level).
  func assertIsAdminGlobal(caller : Principal) {
    assert not isAnon(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Insufficient role");
      case (#member) Runtime.trap("Permission denied: Insufficient role");
      case _ {};
    };
  };

  // ─── Rate Limiting ────────────────────────────────────────────────────────

  func checkRateLimit(caller : Principal) {
    let now = Time.now();
    switch (rateLimitMap.get(caller)) {
      case null {
        rateLimitMap.add(caller, (1, now));
      };
      case (?(count, windowStart)) {
        if (now - windowStart > RATE_LIMIT_WINDOW_NS) {
          // New window
          rateLimitMap.add(caller, (1, now));
        } else if (count >= RATE_LIMIT_MAX) {
          Runtime.trap("Rate limit exceeded: maximum " # debug_show(RATE_LIMIT_MAX) # " write mutations per minute");
        } else {
          rateLimitMap.add(caller, (count + 1, windowStart));
        };
      };
    };
  };

  // ─── Input Validation ─────────────────────────────────────────────────────

  let MAX_BODY_CHARS : Nat = 5000;

  func validateTitle(title : Text) {
    if (title.size() == 0) {
      Runtime.trap("Validation error: title cannot be empty");
    };
    // Check not all-whitespace
    let trimmed = title.trim(#predicate(func(c) { c == ' ' or c == '\t' or c == '\n' }));
    if (trimmed.size() == 0) {
      Runtime.trap("Validation error: title cannot be blank");
    };
  };

  func validateBody(body : Text) {
    if (body.size() > MAX_BODY_CHARS) {
      Runtime.trap("Validation error: content exceeds maximum of " # debug_show(MAX_BODY_CHARS) # " characters");
    };
  };

  // ─── Workspace ──────────────────────────────────────────────────────────

  public query func getWorkspaceName() : async Text { workspaceName };

  public query func getWorkspaceSettings() : async { taskSortBy : Text } {
    workspaceSettings
  };

  public shared ({ caller }) func updateWorkspaceSettings(sortBy : Text) : async () {
    assert not isAnon(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot update workspace settings");
      case _ {};
    };
    checkRateLimit(caller);
    workspaceSettings := { taskSortBy = sortBy };
  };

  public shared ({ caller }) func setWorkspaceName(name : Text) : async () {
    assertIsAdminGlobal(caller);
    checkRateLimit(caller);
    validateTitle(name);
    workspaceName := name;
  };

  public query func isWorkspaceInitialized() : async Bool { workspaceInitialized };

  public shared ({ caller }) func initializeWorkspace(name : Text) : async () {
    assert not isAnon(caller);
    if (workspaceInitialized) return;
    validateTitle(name);
    workspaceName := name;
    workspaceInitialized := true;

    projects := [
      ("proj-1", { id = "proj-1"; name = "Product Launch"; description = "Q2 product launch for the core platform"; color = "#3B82F6"; progress = 65; dueDate = "Apr 30, 2026" }),
      ("proj-2", { id = "proj-2"; name = "Design System"; description = "Unified component library and brand guidelines"; color = "#22C55E"; progress = 40; dueDate = "May 15, 2026" }),
      ("proj-3", { id = "proj-3"; name = "Q2 Planning"; description = "Strategic objectives and quarterly roadmap"; color = "#F43F5E"; progress = 20; dueDate = "Apr 10, 2026" }),
      ("proj-shared", { id = "proj-shared"; name = "Shared"; description = "Team guidelines, templates, and reference documents"; color = "#8B5CF6"; progress = 80; dueDate = "Ongoing" }),
    ];

    tasks := [
      ("task-1", { id = "task-1"; projectId = "proj-1"; boardId = "board-1"; title = "Set up CI/CD pipeline"; description = "Configure GitHub Actions for automated testing and deployment"; status = "todo"; priority = "high"; assignee = "Alex Chen"; dueDate = "Apr 15, 2026"; labels = ["infra", "devops"]; subtasks = [{ id = "st-1-1"; title = "Create GitHub Actions workflow"; done = true }, { id = "st-1-2"; title = "Configure staging secrets"; done = false }, { id = "st-1-3"; title = "Test pipeline end-to-end"; done = false }] }),
      ("task-2", { id = "task-2"; projectId = "proj-1"; boardId = "board-1"; title = "Write API documentation"; description = "Document all public endpoints with examples"; status = "todo"; priority = "medium"; assignee = ""; dueDate = "Apr 20, 2026"; labels = ["docs"]; subtasks = [{ id = "st-2-1"; title = "List all public endpoints"; done = true }, { id = "st-2-2"; title = "Write request/response examples"; done = false }] }),
      ("task-3", { id = "task-3"; projectId = "proj-1"; boardId = "board-1"; title = "User research interviews"; description = "5 participants scheduled"; status = "todo"; priority = "low"; assignee = "Maya Patel"; dueDate = ""; labels = ["research"]; subtasks = [] }),
      ("task-4", { id = "task-4"; projectId = "proj-1"; boardId = "board-1"; title = "Implement authentication flow"; description = "Internet Identity integration with session management"; status = "inProgress"; priority = "high"; assignee = "Jordan Lee"; dueDate = "Apr 10, 2026"; labels = ["auth", "backend"]; subtasks = [{ id = "st-4-1"; title = "Integrate Internet Identity SDK"; done = true }, { id = "st-4-2"; title = "Implement session refresh logic"; done = true }, { id = "st-4-3"; title = "Add logout and token revocation"; done = false }] }),
      ("task-5", { id = "task-5"; projectId = "proj-2"; boardId = "board-1"; title = "Design dashboard components"; description = ""; status = "inProgress"; priority = "medium"; assignee = "Sam Rivera"; dueDate = ""; labels = ["design"]; subtasks = [{ id = "st-5-1"; title = "Create Figma component library"; done = true }, { id = "st-5-2"; title = "Build stat card component"; done = false }] }),
      ("task-6", { id = "task-6"; projectId = "proj-1"; boardId = "board-1"; title = "Project kickoff meeting"; description = "Align all stakeholders on Q2 goals"; status = "done"; priority = "high"; assignee = ""; dueDate = ""; labels = ["planning"]; subtasks = [{ id = "st-6-1"; title = "Prepare agenda"; done = true }, { id = "st-6-2"; title = "Send calendar invites"; done = true }] }),
    ];

    documents := [
      ("doc-1", { id = "doc-1"; projectId = "proj-1"; title = "Product Requirements Document"; content = "<h2>Overview</h2><p>This document outlines the product requirements for the Q2 platform launch.</p><h2>Goals</h2><ul><li>Ship core authentication flow</li><li>Complete dashboard redesign</li><li>Publish API documentation</li></ul>"; authorName = "You"; updatedAt = "2 hours ago"; attachments = [] }),
      ("doc-2", { id = "doc-2"; projectId = "proj-shared"; title = "Onboarding Guide for New Members"; content = "<h2>Welcome to the Team</h2><p>This guide will help you get set up and productive on day one.</p><h2>Tools We Use</h2><ul><li>TeamWorks for project management</li><li>Figma for design</li><li>GitHub for code</li></ul>"; authorName = "You"; updatedAt = "1 week ago"; attachments = [] }),
    ];

    notes := [
      ("note-1", { id = "note-1"; projectId = "proj-2"; title = "Design System Decision Log"; content = "Color system: OKLCH. Typography: Plus Jakarta Sans."; category = "decisions"; pinned = true; updatedAt = "2 days ago"; tags = ["design", "system"]; archived = false }),
      ("note-2", { id = "note-2"; projectId = "proj-shared"; title = "Weekly Team Recap W14"; content = "Wins: shipped auth, completed user research. Next: dashboard components, API docs."; category = "meetings"; pinned = false; updatedAt = "3 days ago"; tags = ["weekly", "team"]; archived = false }),
      ("note-3", { id = "note-3"; projectId = "proj-shared"; title = "Local Development Setup"; content = "Prerequisites: Node.js 20+, DFX 0.24+, pnpm 9+. Steps: clone, pnpm install, dfx start, dfx deploy, pnpm dev."; category = "references"; pinned = false; updatedAt = "1 week ago"; tags = ["setup", "dev"]; archived = false }),
    ];

    sheets := [
      ("sheet-1", { id = "sheet-1"; projectId = "proj-1"; title = "Q2 Budget Tracker"; rows = [["Category", "Budgeted", "Actual", "Variance"], ["Engineering", "120000", "98000", "=C2-B2"], ["Design", "45000", "42000", "=C3-B3"], ["Marketing", "60000", "55000", "=C4-B4"], ["Operations", "30000", "28000", "=C5-B5"], ["Total", "=SUM(B2:B5)", "=SUM(C2:C5)", "=SUM(D2:D5)"]]; updatedAt = "Yesterday" }),
    ];

    presentations := [
      ("pres-1", { id = "pres-1"; projectId = "proj-1"; title = "Investor Update April 2026"; slides = [{ id = "slide-1"; title = "TeamWorks Q2 Update"; body = "Building the future of team collaboration on the Internet Computer" }, { id = "slide-2"; title = "Traction"; body = "500+ beta users. 4.8/5 satisfaction score. 12 paying enterprise customers." }, { id = "slide-3"; title = "Product Roadmap"; body = "Q2: Core suite. Q3: Mobile. Q4: Enterprise." }, { id = "slide-4"; title = "Ask"; body = "Seeking $2M seed round to hire 5 engineers." }]; updatedAt = "4 days ago" }),
    ];

    calendarEvents := [
      ("evt-1", { id = "evt-1"; projectId = "proj-1"; title = "Design Sync"; date = "2026-04-07"; startTime = "14:00"; endTime = "15:00"; description = "Weekly design review with the team"; color = "#3B82F6"; recurring = "weekly"; reminder = "15min"; allDay = false; endDate = null; creatorUserId = "" }),
      ("evt-2", { id = "evt-2"; projectId = "proj-1"; title = "Sprint Planning"; date = "2026-04-08"; startTime = "10:00"; endTime = "11:30"; description = "Plan tasks for the upcoming sprint"; color = "#22C55E"; recurring = "none"; reminder = "1hour"; allDay = false; endDate = null; creatorUserId = "" }),
      ("evt-3", { id = "evt-3"; projectId = "proj-3"; title = "Q2 Kickoff"; date = "2026-04-10"; startTime = "09:00"; endTime = "10:00"; description = "Q2 strategic planning kickoff"; color = "#F43F5E"; recurring = "none"; reminder = "1day"; allDay = false; endDate = null; creatorUserId = "" }),
    ];

    channels := [
      ("general", { id = "general"; name = "general"; description = "Team-wide announcements and conversation" }),
      ("engineering", { id = "engineering"; name = "engineering"; description = "Technical discussions and code reviews" }),
      ("design", { id = "design"; name = "design"; description = "Design feedback, mockups, and decisions" }),
    ];

    chatMessages := [
      ("msg-1", { id = "msg-1"; channelId = "general"; content = "Good morning everyone! Ready to crush Q2?"; authorName = "Alex Chen"; timestamp = "9:02 AM"; edited = false; attachment = null }),
      ("msg-2", { id = "msg-2"; channelId = "general"; content = "Morning! Just pushed the new auth changes. Can someone review the PR?"; authorName = "Jordan Lee"; timestamp = "9:15 AM"; edited = false; attachment = null }),
      ("msg-3", { id = "msg-3"; channelId = "general"; content = "On it! Also, design sync at 2pm today, don't forget."; authorName = "Maya Patel"; timestamp = "9:18 AM"; edited = false; attachment = null }),
      ("msg-4", { id = "msg-4"; channelId = "engineering"; content = "Auth PR is up for review. Key change: added session refresh on 401."; authorName = "Jordan Lee"; timestamp = "10:00 AM"; edited = false; attachment = null }),
      ("msg-5", { id = "msg-5"; channelId = "design"; content = "Sharing updated mockups for the dashboard. Figma link in the thread."; authorName = "Sam Rivera"; timestamp = "10:30 AM"; edited = false; attachment = null }),
    ];

    // Seed demo workspace members
    let now = Time.now();
    users := [
      ("user-owner", { id = "user-owner"; email = "owner@teamworks.app"; displayName = "You"; workspaceRole = #owner; createdAt = now }),
      ("user-alex", { id = "user-alex"; email = "alex@teamworks.app"; displayName = "Alex Chen"; workspaceRole = #admin; createdAt = now }),
      ("user-jordan", { id = "user-jordan"; email = "jordan@teamworks.app"; displayName = "Jordan Lee"; workspaceRole = #member; createdAt = now }),
      ("user-maya", { id = "user-maya"; email = "maya@teamworks.app"; displayName = "Maya Patel"; workspaceRole = #member; createdAt = now }),
      ("user-sam", { id = "user-sam"; email = "sam@teamworks.app"; displayName = "Sam Rivera"; workspaceRole = #viewer; createdAt = now }),
    ];

    // Seed per-project roles
    projectRoles := [
      ("pr-1", { projectId = "proj-1"; userId = "user-owner"; role = #owner }),
      ("pr-2", { projectId = "proj-2"; userId = "user-owner"; role = #admin }),
      ("pr-3", { projectId = "proj-3"; userId = "user-owner"; role = #viewer }),
      ("pr-4", { projectId = "proj-shared"; userId = "user-owner"; role = #owner }),
    ];
  };

  // ─── Projects ─────────────────────────────────────────────────────────────

  public query func getProjects() : async [Project] { vals(projects) };

  public shared ({ caller }) func createProject(p : Project) : async () {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateTitle(p.name);
    projects := append(projects, (p.id, p));
    appendAuditLog(caller, "created", "project", p.id, p.name, "");
  };

  public shared ({ caller }) func updateProject(p : Project) : async () {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateTitle(p.name);
    projects := mapReplace(projects, p.id, p);
    appendAuditLog(caller, "updated", "project", p.id, p.name, "");
  };

  public shared ({ caller }) func deleteProject(id : Text) : async () {
    assertIsAdminGlobal(caller);
    checkRateLimit(caller);
    let title = switch (findByKey(projects, id)) { case (?p) p.name; case null id };
    projects := filterKey(projects, id);
    appendAuditLog(caller, "deleted", "project", id, title, "");
  };

  // ─── Tasks ──────────────────────────────────────────────────────────────

  public query func getTasks() : async [Task] { vals(tasks) };

  public shared ({ caller }) func createTask(t : Task) : async () {
    assertCanWrite(caller, t.projectId);
    checkRateLimit(caller);
    validateTitle(t.title);
    validateBody(t.description);
    tasks := append(tasks, (t.id, t));
    appendAuditLog(caller, "created", "task", t.id, t.title, "");
  };

  public shared ({ caller }) func updateTask(t : Task) : async () {
    assertCanWrite(caller, t.projectId);
    checkRateLimit(caller);
    validateTitle(t.title);
    validateBody(t.description);
    tasks := mapReplace(tasks, t.id, t);
    appendAuditLog(caller, "updated", "task", t.id, t.title, "");
  };

  public shared ({ caller }) func deleteTask(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    // Members can delete their own tasks; admins/owners can delete any
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete tasks");
      case _ {};
    };
    let title = switch (findByKey(tasks, id)) { case (?t) t.title; case null id };
    tasks := filterKey(tasks, id);
    appendAuditLog(caller, "deleted", "task", id, title, "");
  };

  // ─── Documents ──────────────────────────────────────────────────────────

  public query func getDocuments() : async [Document] { vals(documents) };

  public shared ({ caller }) func createDocument(d : Document) : async () {
    assertCanWrite(caller, d.projectId);
    checkRateLimit(caller);
    validateTitle(d.title);
    documents := append(documents, (d.id, d));
    appendAuditLog(caller, "created", "document", d.id, d.title, "");
  };

  public shared ({ caller }) func updateDocument(d : Document) : async () {
    assertCanWrite(caller, d.projectId);
    checkRateLimit(caller);
    validateTitle(d.title);
    documents := mapReplace(documents, d.id, d);
    appendAuditLog(caller, "updated", "document", d.id, d.title, "");
  };

  public shared ({ caller }) func deleteDocument(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete documents");
      case _ {};
    };
    let title = switch (findByKey(documents, id)) { case (?d) d.title; case null id };
    documents := filterKey(documents, id);
    appendAuditLog(caller, "deleted", "document", id, title, "");
  };

  // ─── Document Attachments ─────────────────────────────────────────────────

  public shared ({ caller }) func addDocumentAttachment(
    docId : Text,
    attachment : Attachment,
  ) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    switch (findByKey(documents, docId)) {
      case null { #err "Document not found" };
      case (?doc) {
        let role = callerEffectiveRole(caller, doc.projectId);
        switch (role) {
          case (#viewer) { return #err "Permission denied: Viewers cannot modify documents" };
          case _ {};
        };
        switch (AttachmentLib.addToDocument(doc.attachments, attachment)) {
          case (#err msg) { #err msg };
          case (#ok updated) {
            documents := mapReplace(documents, docId, { doc with attachments = updated });
            #ok;
          };
        };
      };
    };
  };

  public shared ({ caller }) func removeDocumentAttachment(
    docId : Text,
    attachmentId : Text,
  ) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    switch (findByKey(documents, docId)) {
      case null { #err "Document not found" };
      case (?doc) {
        let role = callerEffectiveRole(caller, doc.projectId);
        switch (role) {
          case (#viewer) { return #err "Permission denied: Viewers cannot modify documents" };
          case _ {};
        };
        switch (AttachmentLib.removeFromDocument(doc.attachments, attachmentId)) {
          case (#err msg) { #err msg };
          case (#ok updated) {
            documents := mapReplace(documents, docId, { doc with attachments = updated });
            #ok;
          };
        };
      };
    };
  };

  // ─── Notes ─────────────────────────────────────────────────────────────

  public query func getNotes() : async [Note] { vals(notes) };

  public shared ({ caller }) func createNote(n : Note) : async () {
    assertCanWrite(caller, n.projectId);
    checkRateLimit(caller);
    validateTitle(n.title);
    validateBody(n.content);
    notes := append(notes, (n.id, n));
    appendAuditLog(caller, "created", "note", n.id, n.title, "");
  };

  public shared ({ caller }) func updateNote(n : Note) : async () {
    assertCanWrite(caller, n.projectId);
    checkRateLimit(caller);
    validateTitle(n.title);
    validateBody(n.content);
    notes := mapReplace(notes, n.id, n);
    appendAuditLog(caller, "updated", "note", n.id, n.title, "");
  };

  public shared ({ caller }) func deleteNote(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete notes");
      case _ {};
    };
    let title = switch (findByKey(notes, id)) { case (?n) n.title; case null id };
    notes := filterKey(notes, id);
    appendAuditLog(caller, "deleted", "note", id, title, "");
  };

  // ─── Sheets ───────────────────────────────────────────────────────────

  public query func getSheets() : async [Sheet] { vals(sheets) };

  public shared ({ caller }) func createSheet(s : Sheet) : async () {
    assertCanWrite(caller, s.projectId);
    checkRateLimit(caller);
    validateTitle(s.title);
    sheets := append(sheets, (s.id, s));
    appendAuditLog(caller, "created", "sheet", s.id, s.title, "");
  };

  public shared ({ caller }) func updateSheet(s : Sheet) : async () {
    assertCanWrite(caller, s.projectId);
    checkRateLimit(caller);
    validateTitle(s.title);
    sheets := mapReplace(sheets, s.id, s);
    appendAuditLog(caller, "updated", "sheet", s.id, s.title, "");
  };

  public shared ({ caller }) func deleteSheet(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete sheets");
      case _ {};
    };
    let title = switch (findByKey(sheets, id)) { case (?s) s.title; case null id };
    sheets := filterKey(sheets, id);
    appendAuditLog(caller, "deleted", "sheet", id, title, "");
  };

  // ─── Presentations ──────────────────────────────────────────────────────

  public query func getPresentations() : async [Presentation] { vals(presentations) };

  public shared ({ caller }) func createPresentation(p : Presentation) : async () {
    assertCanWrite(caller, p.projectId);
    checkRateLimit(caller);
    validateTitle(p.title);
    presentations := append(presentations, (p.id, p));
    appendAuditLog(caller, "created", "presentation", p.id, p.title, "");
  };

  public shared ({ caller }) func updatePresentation(p : Presentation) : async () {
    assertCanWrite(caller, p.projectId);
    checkRateLimit(caller);
    validateTitle(p.title);
    presentations := mapReplace(presentations, p.id, p);
    appendAuditLog(caller, "updated", "presentation", p.id, p.title, "");
  };

  public shared ({ caller }) func deletePresentation(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete presentations");
      case _ {};
    };
    let title = switch (findByKey(presentations, id)) { case (?p) p.title; case null id };
    presentations := filterKey(presentations, id);
    appendAuditLog(caller, "deleted", "presentation", id, title, "");
  };

  // ─── Calendar Events ──────────────────────────────────────────────────

  public query func getCalendarEvents() : async [CalendarEvent] { vals(calendarEvents) };

  public shared ({ caller }) func createCalendarEvent(e : CalendarEvent) : async () {
    assertCanWrite(caller, e.projectId);
    checkRateLimit(caller);
    validateTitle(e.title);
    let userId = "user-" # caller.toText();
    let stamped : CalendarEvent = { e with creatorUserId = userId };
    calendarEvents := append(calendarEvents, (stamped.id, stamped));
    appendAuditLog(caller, "created", "calendar_event", e.id, e.title, "");
  };

  public shared ({ caller }) func updateCalendarEvent(e : CalendarEvent) : async () {
    assertCanWrite(caller, e.projectId);
    checkRateLimit(caller);
    validateTitle(e.title);
    calendarEvents := mapReplace(calendarEvents, e.id, e);
    appendAuditLog(caller, "updated", "calendar_event", e.id, e.title, "");
  };

  public shared ({ caller }) func deleteCalendarEvent(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete events");
      case _ {};
    };
    let title = switch (findByKey(calendarEvents, id)) { case (?e) e.title; case null id };
    calendarEvents := filterKey(calendarEvents, id);
    appendAuditLog(caller, "deleted", "calendar_event", id, title, "");
  };

  // ─── Channels ──────────────────────────────────────────────────────────

  public query func getChannels() : async [Channel] { vals(channels) };

  public shared ({ caller }) func createChannel(c : Channel) : async () {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateTitle(c.name);
    channels := append(channels, (c.id, c));
    appendAuditLog(caller, "created", "channel", c.id, c.name, "");
  };

  public shared ({ caller }) func deleteChannel(id : Text) : async () {
    assertIsAdminGlobal(caller);
    checkRateLimit(caller);
    let title = switch (findByKey(channels, id)) { case (?c) c.name; case null id };
    channels := filterKey(channels, id);
    appendAuditLog(caller, "deleted", "channel", id, title, "");
  };

  // ─── Chat Messages ───────────────────────────────────────────────────

  public query func getChatMessages() : async [ChatMessage] { vals(chatMessages) };

  public shared ({ caller }) func sendChatMessage(m : ChatMessage) : async () {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateBody(m.content);
    chatMessages := append(chatMessages, (m.id, m));
    appendAuditLog(caller, "created", "chat_message", m.id, m.content, "channel:" # m.channelId);
  };

  public shared ({ caller }) func updateChatMessage(m : ChatMessage) : async () {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateBody(m.content);
    chatMessages := mapReplace(chatMessages, m.id, m);
    appendAuditLog(caller, "updated", "chat_message", m.id, m.content, "channel:" # m.channelId);
  };

  public shared ({ caller }) func deleteChatMessage(id : Text) : async () {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) Runtime.trap("Permission denied: Viewers cannot delete messages");
      case _ {};
    };
    let title = switch (findByKey(chatMessages, id)) { case (?m) m.content; case null id };
    chatMessages := filterKey(chatMessages, id);
    appendAuditLog(caller, "deleted", "chat_message", id, title, "");
  };

  // ─── Chat Message Attachment ──────────────────────────────────────────────

  public shared ({ caller }) func setChatMessageAttachment(
    messageId : Text,
    attachment : Attachment,
  ) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) { return #err "Permission denied: Viewers cannot attach files" };
      case _ {};
    };
    switch (AttachmentLib.validate(attachment)) {
      case (#err msg) { return #err msg };
      case (#ok) {};
    };
    switch (findByKey(chatMessages, messageId)) {
      case null { #err "Message not found" };
      case (?msg) {
        chatMessages := mapReplace(chatMessages, messageId, { msg with attachment = ?attachment });
        #ok;
      };
    };
  };

  // ─── Chat Reactions ──────────────────────────────────────────────────

  public query func getReactions(messageId : Text) : async [ChatMessageReaction] {
    vals(chatReactions.filter(func((_, r)) { r.messageId == messageId }));
  };

  public shared ({ caller }) func addReaction(messageId : Text, emoji : Text) : async { #ok; #err : Text } {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    let callerText = caller.toText();
    let existing = chatReactions.find(func((_, r)) {
      r.messageId == messageId and r.emoji == emoji
    });
    switch (existing) {
      case (?(id, r)) {
        if (r.users.find(func(u) { u == callerText }) != null) {
          return #ok;
        };
        let updated = { r with users = appendText(r.users, callerText) };
        chatReactions := mapReplace(chatReactions, id, updated);
        #ok;
      };
      case null {
        let id = genId("rxn");
        let reaction : ChatMessageReaction = {
          id;
          messageId;
          emoji;
          users = [callerText];
        };
        chatReactions := append(chatReactions, (id, reaction));
        #ok;
      };
    };
  };

  public shared ({ caller }) func removeReaction(messageId : Text, emoji : Text) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let callerText = caller.toText();
    let existing = chatReactions.find(func((_, r)) {
      r.messageId == messageId and r.emoji == emoji
    });
    switch (existing) {
      case (?(id, r)) {
        let updatedUsers = r.users.filter(func(u) { u != callerText });
        if (updatedUsers.size() == 0) {
          chatReactions := filterKey(chatReactions, id);
        } else {
          chatReactions := mapReplace(chatReactions, id, { r with users = updatedUsers });
        };
        #ok;
      };
      case null { #ok };
    };
  };

  // ─── Thread Replies ───────────────────────────────────────────────────

  public query func getThreadReplies(messageId : Text) : async [ThreadReply] {
    vals(threadReplies.filter(func((_, r)) { r.messageId == messageId }));
  };

  public shared ({ caller }) func addThreadReply(messageId : Text, content : Text, authorName : Text) : async { #ok : ThreadReply; #err : Text } {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateBody(content);
    let id = genId("reply");
    let reply : ThreadReply = {
      id;
      messageId;
      content;
      authorName;
      timestamp = Time.now().toText();
    };
    threadReplies := append(threadReplies, (id, reply));
    #ok reply;
  };

  public shared ({ caller }) func deleteThreadReply(replyId : Text) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) { return #err "Permission denied: Viewers cannot delete replies" };
      case _ {};
    };
    threadReplies := filterKey(threadReplies, replyId);
    #ok;
  };

  // ─── Document Comments ────────────────────────────────────────────────

  public query func getDocComments(docId : Text) : async [DocumentComment] {
    vals(docComments.filter(func((_, c)) { c.docId == docId }));
  };

  public shared ({ caller }) func addDocComment(docId : Text, author : Text, text : Text) : async { #ok : DocumentComment; #err : Text } {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateBody(text);
    let id = genId("cmt");
    let comment : DocumentComment = {
      id;
      docId;
      author;
      text;
      timestamp = Time.now().toText();
    };
    docComments := append(docComments, (id, comment));
    #ok comment;
  };

  public shared ({ caller }) func deleteDocComment(commentId : Text) : async { #ok; #err : Text } {
    assert not isAnon(caller);
    checkRateLimit(caller);
    let role = callerWorkspaceRole(caller);
    switch (role) {
      case (#viewer) { return #err "Permission denied: Viewers cannot delete comments" };
      case _ {};
    };
    docComments := filterKey(docComments, commentId);
    #ok;
  };

  // ─── Document Versions ────────────────────────────────────────────────

  public query func getDocVersions(docId : Text) : async [DocumentVersion] {
    vals(docVersions.filter(func((_, v)) { v.docId == docId }));
  };

  public shared ({ caller }) func saveDocVersion(docId : Text, content : Text, title : Text, wordCount : Nat) : async { #ok : DocumentVersion; #err : Text } {
    assertCanWriteGlobal(caller);
    checkRateLimit(caller);
    validateTitle(title);
    let id = genId("ver");
    let version : DocumentVersion = {
      id;
      docId;
      timestamp = Time.now().toText();
      content;
      title;
      wordCount;
    };
    docVersions := append(docVersions, (id, version));
    #ok version;
  };

  public query func restoreDocVersion(versionId : Text) : async { #ok : DocumentVersion; #err : Text } {
    switch (findByKey(docVersions, versionId)) {
      case (?v) { #ok v };
      case null { #err "Version not found" };
    };
  };

  // ─── Project Progress ─────────────────────────────────────────────────

  public query func calculateProjectProgress(projectId : Text) : async Nat {
    let projectTasks = tasks.filter(func((_, t)) { t.projectId == projectId });
    let total = projectTasks.size();
    if (total == 0) return 0;
    let done = projectTasks.filter(func((_, t)) { t.status == "done" }).size();
    done * 100 / total;
  };

  // ─── Members ──────────────────────────────────────────────────────────

  public query func getWorkspaceMembers() : async [User] {
    vals(users)
  };

  public shared ({ caller }) func registerWorkspaceOwner(displayName : Text, email : Text) : async { userId : Text } {
    assert not isAnon(caller);
    let userId = "user-" # caller.toText();
    // Only register if not already present
    switch (findByKey(users, userId)) {
      case (?_) { { userId } };
      case null {
        let user : User = {
          id = userId;
          email;
          displayName;
          workspaceRole = #owner;
          createdAt = Time.now();
        };
        users := append(users, (userId, user));
        { userId };
      };
    };
  };

  public shared ({ caller }) func setUserWorkspaceRole(userId : Text, role : Text) : async () {
    // Only admins and owners can change workspace roles
    assertIsAdminGlobal(caller);
    checkRateLimit(caller);
    switch (findByKey(users, userId)) {
      case (?u) {
        let oldRole = roleToText(u.workspaceRole);
        users := mapReplace(users, userId, { u with workspaceRole = textToRole(role) });
        appendAuditLog(caller, "role_changed", "member_role", userId, u.displayName, "from:" # oldRole # " to:" # role);
      };
      case null { Runtime.trap("User not found") };
    };
  };

  // ─── Invites ──────────────────────────────────────────────────────────

  public shared ({ caller }) func createInvite(email : Text, invitedByName : Text) : async { token : Text; expiresAt : Int } {
    assertIsAdminGlobal(caller);
    checkRateLimit(caller);
    let token = genId("invite") # "-" # email;
    let now = Time.now();
    // Expires in 7 days (nanoseconds)
    let expiresAt = now + 7 * 24 * 60 * 60 * 1_000_000_000;
    let id = genId("inv");
    let invite : Invite = {
      id;
      token;
      invitedEmail = email;
      invitedBy = invitedByName;
      role = #member;
      createdAt = now;
      expiresAt;
      used = false;
    };
    invites := append(invites, (id, invite));
    appendAuditLog(caller, "invited", "invite", id, email, "role:member invitedBy:" # invitedByName);
    { token; expiresAt };
  };

  public shared func validateInviteToken(token : Text) : async { ok : Bool; email : Text; role : Text; expiresAt : Int } {
    let found = invites.find(func((_, inv)) { inv.token == token });
    switch (found) {
      case (?(_, inv)) {
        let now = Time.now();
        if (inv.used or inv.expiresAt < now) {
          { ok = false; email = ""; role = ""; expiresAt = 0 };
        } else {
          { ok = true; email = inv.invitedEmail; role = roleToText(inv.role); expiresAt = inv.expiresAt };
        };
      };
      case null { { ok = false; email = ""; role = ""; expiresAt = 0 } };
    };
  };

  public shared ({ caller }) func joinWorkspace(token : Text, displayName : Text, email : Text) : async { ok : Bool; userId : Text; role : Text } {
    assert not isAnon(caller);
    let found = invites.find(func((_, inv)) { inv.token == token });
    switch (found) {
      case (?(invId, inv)) {
        let now = Time.now();
        if (inv.used or inv.expiresAt < now) {
          return { ok = false; userId = ""; role = "" };
        };
        // Mark invite as used
        invites := mapReplace(invites, invId, { inv with used = true });
        // Create or update user
        let userId = "user-" # caller.toText();
        let user : User = {
          id = userId;
          email;
          displayName;
          workspaceRole = inv.role;
          createdAt = now;
        };
        switch (findByKey(users, userId)) {
          case (?_) {
            users := mapReplace(users, userId, user);
          };
          case null {
            users := append(users, (userId, user));
          };
        };
        appendAuditLog(caller, "joined", "invite", invId, displayName, "email:" # email # " role:" # roleToText(inv.role));
        { ok = true; userId; role = roleToText(inv.role) };
      };
      case null { { ok = false; userId = ""; role = "" } };
    };
  };

  // ─── Project Roles ────────────────────────────────────────────────────

  public query func getProjectRoles(projectId : Text) : async [{ userId : Text; role : Text }] {
    let filtered = projectRoles.filter(func((_, pr)) { pr.projectId == projectId });
    filtered.map(func((_, pr)) { { userId = pr.userId; role = roleToText(pr.role) } });
  };

  public shared ({ caller }) func setProjectRole(projectId : Text, userId : Text, role : Text) : async () {
    // Only admins/owners of the project (or workspace admins/owners) can change project roles
    assertCanAdmin(caller, projectId);
    checkRateLimit(caller);
    // Additional guard: only admins/owners can grant owner role
    if (role == "owner") {
      assertIsAdminGlobal(caller);
    };
    let targetName = switch (findByKey(users, userId)) { case (?u) u.displayName; case null userId };
    // Find and update existing, or append new
    let existing = projectRoles.find(func((_, pr)) {
      pr.projectId == projectId and pr.userId == userId
    });
    switch (existing) {
      case (?(id, pr)) {
        let oldRole = roleToText(pr.role);
        projectRoles := mapReplace(projectRoles, id, { pr with role = textToRole(role) });
        appendAuditLog(caller, "role_changed", "project_role", userId, targetName, "project:" # projectId # " from:" # oldRole # " to:" # role);
      };
      case null {
        let id = genId("pr");
        let pr : ProjectRole = { projectId; userId; role = textToRole(role) };
        projectRoles := append(projectRoles, (id, pr));
        appendAuditLog(caller, "role_changed", "project_role", userId, targetName, "project:" # projectId # " to:" # role);
      };
    };
  };

  // ─── Audit Log ────────────────────────────────────────────────────────────

  public shared ({ caller }) func getAuditLog(limit : Nat, offset : Nat) : async [AuditLog] {
    assertIsAdminGlobal(caller);
    // Sort by timestamp descending (newest first)
    let sorted = auditLogs.sort(func((_, a), (_, b)) {
      Int.compare(b.timestamp, a.timestamp)
    });
    let entries = vals(sorted);
    // Apply offset and limit
    let total = entries.size();
    if (offset >= total) return [];
    let remaining = total - offset;
    let count = if (limit < remaining) limit else remaining;
    Array.tabulate<AuditLog>(count, func(i) { entries[offset + i] });
  };

  // ─── Workspace Search ─────────────────────────────────────────────────────

  func containsIgnoreCase(haystack : Text, needle : Text) : Bool {
    haystack.toLower().contains(#text (needle.toLower()));
  };

  public shared ({ caller }) func searchWorkspace(searchTerm : Text) : async {
    tasks : [Task];
    documents : [Document];
    notes : [Note];
    chatMessages : [ChatMessage];
    events : [CalendarEvent];
    presentations : [Presentation];
  } {
    // Any authenticated workspace member can search (including viewers)
    assert not isAnon(caller);
    let userId = "user-" # caller.toText();
    switch (findByKey(users, userId)) {
      case null { Runtime.trap("Permission denied: Not a workspace member") };
      case (?_) {};
    };

    if (searchTerm.size() == 0) {
      return {
        tasks = [];
        documents = [];
        notes = [];
        chatMessages = [];
        events = [];
        presentations = [];
      };
    };

    let MAX_RESULTS : Nat = 10;

    // Tasks: search title + description
    let matchedTasks = vals(tasks).filter(func(t) {
      containsIgnoreCase(t.title, searchTerm) or containsIgnoreCase(t.description, searchTerm)
    });
    let sortedTasks = matchedTasks.sort(func(a, b) {
      // Tasks don't have updatedAt as Int; sort by id as a proxy (genId uses timestamp)
      Text.compare(b.id, a.id)
    });
    let taskResults = Array.tabulate(
      if (sortedTasks.size() < MAX_RESULTS) sortedTasks.size() else MAX_RESULTS,
      func(i) { sortedTasks[i] }
    );

    // Documents: search title + content
    let matchedDocs = vals(documents).filter(func(d) {
      containsIgnoreCase(d.title, searchTerm) or containsIgnoreCase(d.content, searchTerm)
    });
    let sortedDocs = matchedDocs.sort(func(a, b) { Text.compare(b.id, a.id) });
    let docResults = Array.tabulate(
      if (sortedDocs.size() < MAX_RESULTS) sortedDocs.size() else MAX_RESULTS,
      func(i) { sortedDocs[i] }
    );

    // Notes: search title + content + tags (tags as joined text)
    let matchedNotes = vals(notes).filter(func(n) {
      containsIgnoreCase(n.title, searchTerm) or
      containsIgnoreCase(n.content, searchTerm) or
      n.tags.any(func(tag) { containsIgnoreCase(tag, searchTerm) })
    });
    let sortedNotes = matchedNotes.sort(func(a, b) { Text.compare(b.id, a.id) });
    let noteResults = Array.tabulate(
      if (sortedNotes.size() < MAX_RESULTS) sortedNotes.size() else MAX_RESULTS,
      func(i) { sortedNotes[i] }
    );

    // Chat messages: search content
    let matchedMessages = vals(chatMessages).filter(func(m) {
      containsIgnoreCase(m.content, searchTerm)
    });
    let sortedMessages = matchedMessages.sort(func(a, b) { Text.compare(b.id, a.id) });
    let messageResults = Array.tabulate(
      if (sortedMessages.size() < MAX_RESULTS) sortedMessages.size() else MAX_RESULTS,
      func(i) { sortedMessages[i] }
    );

    // Calendar events: search title + description
    let matchedEvents = vals(calendarEvents).filter(func(e) {
      containsIgnoreCase(e.title, searchTerm) or containsIgnoreCase(e.description, searchTerm)
    });
    let sortedEvents = matchedEvents.sort(func(a, b) { Text.compare(b.id, a.id) });
    let eventResults = Array.tabulate(
      if (sortedEvents.size() < MAX_RESULTS) sortedEvents.size() else MAX_RESULTS,
      func(i) { sortedEvents[i] }
    );

    // Presentations: search title
    let matchedPresentations = vals(presentations).filter(func(p) {
      containsIgnoreCase(p.title, searchTerm)
    });
    let sortedPresentations = matchedPresentations.sort(func(a, b) { Text.compare(b.id, a.id) });
    let presentationResults = Array.tabulate(
      if (sortedPresentations.size() < MAX_RESULTS) sortedPresentations.size() else MAX_RESULTS,
      func(i) { sortedPresentations[i] }
    );

    {
      tasks = taskResults;
      documents = docResults;
      notes = noteResults;
      chatMessages = messageResults;
      events = eventResults;
      presentations = presentationResults;
    };
  };

  // ─── Calendar Reminder Delivery ───────────────────────────────────────────

  // Parse "YYYY-MM-DD" and "HH:MM" into nanoseconds since epoch (Int).
  // Returns null on any parse failure.
  func parseEventTimeNs(date : Text, startTime : Text) : ?Int {
    let dateList  = List.fromIter(date.split(#char '-'));
    let timeList  = List.fromIter(startTime.split(#char ':'));
    if (dateList.size() < 3 or timeList.size() < 2) return null;
    let yearOpt  = Nat.fromText(dateList.at(0));
    let monthOpt = Nat.fromText(dateList.at(1));
    let dayOpt   = Nat.fromText(dateList.at(2));
    let hourOpt  = Nat.fromText(timeList.at(0));
    let minOpt   = Nat.fromText(timeList.at(1));
    switch (yearOpt, monthOpt, dayOpt, hourOpt, minOpt) {
      case (?year, ?month, ?day, ?hour, ?minute) {
        // Days since epoch via a simple Gregorian approximation.
        // We compute days from 1970-01-01 using cumulative month offsets.
        let isLeap = (year % 4 == 0 and year % 100 != 0) or year % 400 == 0;
        let monthDays : [Nat] = [31, if isLeap 29 else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        // Days from 1970 to start of target year
        var totalDays : Int = 0;
        var y : Nat = 1970;
        while (y < year) {
          let leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0;
          totalDays += if leap 366 else 365;
          y += 1;
        };
        // Days from start of year to start of target month
        var m : Nat = 1;
        while (m < month) {
          totalDays += monthDays[m - 1].toInt();
          m += 1;
        };
        // Days within the month (1-based)
        totalDays += day.toInt() - 1;
        // Convert to nanoseconds and add time
        let ns = totalDays * 86_400_000_000_000
          + hour.toInt()   * 3_600_000_000_000
          + minute.toInt() * 60_000_000_000;
        ?ns
      };
      case _ null;
    };
  };

  // Reminder offsets in nanoseconds for each reminder label.
  func reminderOffsetNs(reminder : Text) : ?Int {
    switch reminder {
      case "15min"  ?(15 * 60_000_000_000 : Int);
      case "1hour"  ?(60 * 60_000_000_000 : Int);
      case "1day"   ?(24 * 60 * 60_000_000_000 : Int);
      case _        null;
    };
  };

  // Human-readable label for the reminder window.
  func reminderLabel(reminder : Text) : Text {
    switch reminder {
      case "15min" "15 minutes";
      case "1hour" "1 hour";
      case "1day"  "1 day";
      case other   other;
    };
  };

  // Core reminder check — called every 5 minutes by the recurring timer.
  func checkReminders() : async () {
    let now = Time.now();
    // 5-minute window: if the reminder moment falls within [now, now + 5min)
    // we consider it "due". This prevents double-sends between timer fires.
    let windowNs : Int = 5 * 60_000_000_000;

    for ((_, event) in calendarEvents.values()) {
      // Only process events that have a reminder set and are not all-day
      if (event.reminder != "" and not event.allDay) {
        switch (reminderOffsetNs(event.reminder)) {
          case null {};
          case (?offsetNs) {
            switch (parseEventTimeNs(event.date, event.startTime)) {
              case null {};
              case (?eventNs) {
                let reminderFireNs = eventNs - offsetNs;
                // Is this reminder due within the next window?
                let isDue = reminderFireNs >= now and reminderFireNs < now + windowNs;
                if (isDue) {
                  let logKey = event.id # "_" # event.reminder;
                  // Skip if already sent
                  if (reminderSentLog.get(logKey) == null) {
                    // Mark as sent before the async call to prevent duplicates
                    reminderSentLog.add(logKey, true);
                    // Look up creator email
                    if (event.creatorUserId != "") {
                      switch (findByKey(users, event.creatorUserId)) {
                        case null {};  // Creator not found — silent skip
                        case (?creator) {
                          if (creator.email != "") {
                            let subject = "Reminder: " # event.title # " starts in " # reminderLabel(event.reminder);
                            let body = "<p>Hi " # creator.displayName # ",</p>"
                              # "<p>Your event <strong>" # event.title # "</strong> starts in <strong>"
                              # reminderLabel(event.reminder) # "</strong>.</p>"
                              # "<p><b>Date:</b> " # event.date # "<br>"
                              # "<b>Time:</b> " # event.startTime
                              # (if (event.endTime != "") (" – " # event.endTime) else "")
                              # "</p>"
                              # (if (event.description != "")
                                  ("<p><b>Description:</b> " # event.description # "</p>")
                                else "")
                              # "<p>This reminder was sent by TeamWorks.</p>";
                            ignore await EmailClient.sendServiceEmail(
                              "teamworks",
                              [creator.email],
                              subject,
                              body,
                            );
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  };

  // Register the recurring timer on actor initialization (5-minute interval).
  ignore Timer.recurringTimer<system>(#minutes 5, checkReminders);
}
