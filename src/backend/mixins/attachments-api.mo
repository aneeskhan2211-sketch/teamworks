import AttachmentTypes "../types/attachments";
import AttachmentLib "../lib/attachments";
import Array "mo:core/Array";

/// Public API mixin for file attachments.
///
/// Inject the document and chat-message state arrays when including this mixin
/// in main.mo, e.g.:
///
///   include AttachmentsApi(documents, chatMessages);
///
/// where `documents : [(Text, { id : Text; projectId : Text; title : Text; content : Text; authorName : Text; updatedAt : Text; attachments : [AttachmentTypes.Attachment] })]`
/// and `chatMessages : [(Text, { id : Text; channelId : Text; content : Text; authorName : Text; timestamp : Text; edited : Bool; attachment : ?AttachmentTypes.Attachment })]`
/// use the extended record types that carry the new `attachments` / `attachment` fields.
mixin (
  documents    : [(Text, { id : Text; projectId : Text; title : Text; content : Text; authorName : Text; updatedAt : Text; attachments : [AttachmentTypes.Attachment] })],
  chatMessages : [(Text, { id : Text; channelId : Text; content : Text; authorName : Text; timestamp : Text; edited : Bool; attachment : ?AttachmentTypes.Attachment })],
) {

  type DocEntry = (Text, { id : Text; projectId : Text; title : Text; content : Text; authorName : Text; updatedAt : Text; attachments : [AttachmentTypes.Attachment] });
  type MsgEntry = (Text, { id : Text; channelId : Text; content : Text; authorName : Text; timestamp : Text; edited : Bool; attachment : ?AttachmentTypes.Attachment });

  func findDoc(id : Text) : ?{ id : Text; projectId : Text; title : Text; content : Text; authorName : Text; updatedAt : Text; attachments : [AttachmentTypes.Attachment] } {
    switch (documents.find(func((k, _)) { k == id })) {
      case (?(_, d)) ?d;
      case null null;
    };
  };

  func replaceDoc(id : Text, updated : { id : Text; projectId : Text; title : Text; content : Text; authorName : Text; updatedAt : Text; attachments : [AttachmentTypes.Attachment] }) {
    let newDocs = documents.map<DocEntry, DocEntry>(func((k, v)) {
      if (k == id) (k, updated) else (k, v)
    });
    // In-place update via mapReplace equivalent
    documents := newDocs;
  };

  func findMsg(id : Text) : ?{ id : Text; channelId : Text; content : Text; authorName : Text; timestamp : Text; edited : Bool; attachment : ?AttachmentTypes.Attachment } {
    switch (chatMessages.find(func((k, _)) { k == id })) {
      case (?(_, m)) ?m;
      case null null;
    };
  };

  func replaceMsg(id : Text, updated : { id : Text; channelId : Text; content : Text; authorName : Text; timestamp : Text; edited : Bool; attachment : ?AttachmentTypes.Attachment }) {
    let newMsgs = chatMessages.map<MsgEntry, MsgEntry>(func((k, v)) {
      if (k == id) (k, updated) else (k, v)
    });
    chatMessages := newMsgs;
  };

  /// Add an attachment to a document.
  /// Fails if the document is not found, the attachment exceeds MAX_FILE_SIZE,
  /// or the document already has MAX_DOC_ATTACHMENTS attachments.
  public shared ({ caller }) func addDocumentAttachment(
    docId      : Text,
    attachment : AttachmentTypes.Attachment,
  ) : async { #ok; #err : Text } {
    assert not caller.isAnonymous();
    switch (findDoc(docId)) {
      case null { #err "Document not found" };
      case (?doc) {
        switch (AttachmentLib.addToDocument(doc.attachments, attachment)) {
          case (#err msg) { #err msg };
          case (#ok updated) {
            replaceDoc(docId, { doc with attachments = updated });
            #ok;
          };
        };
      };
    };
  };

  /// Remove an attachment from a document by attachment id.
  /// Fails if the document or attachment is not found.
  public shared ({ caller }) func removeDocumentAttachment(
    docId        : Text,
    attachmentId : Text,
  ) : async { #ok; #err : Text } {
    assert not caller.isAnonymous();
    switch (findDoc(docId)) {
      case null { #err "Document not found" };
      case (?doc) {
        switch (AttachmentLib.removeFromDocument(doc.attachments, attachmentId)) {
          case (#err msg) { #err msg };
          case (#ok updated) {
            replaceDoc(docId, { doc with attachments = updated });
            #ok;
          };
        };
      };
    };
  };

  /// Set (or replace) the single attachment on a chat message.
  /// Pass `null` via updateChatMessage to clear; this call only sets.
  /// Fails if the message is not found or the attachment exceeds MAX_FILE_SIZE.
  public shared ({ caller }) func setChatMessageAttachment(
    messageId  : Text,
    attachment : AttachmentTypes.Attachment,
  ) : async { #ok; #err : Text } {
    assert not caller.isAnonymous();
    switch (AttachmentLib.validate(attachment)) {
      case (#err msg) { return #err msg };
      case (#ok) {};
    };
    switch (findMsg(messageId)) {
      case null { #err "Message not found" };
      case (?msg) {
        replaceMsg(messageId, { msg with attachment = ?attachment });
        #ok;
      };
    };
  };
};
