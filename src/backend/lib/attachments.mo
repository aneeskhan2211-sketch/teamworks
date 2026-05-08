import Types "../types/attachments";
import Array "mo:core/Array";

/// Domain logic for attachment validation and mutation.
/// Stateless — all state is passed in by the caller.
module {
  public type Attachment = Types.Attachment;

  /// Validate an attachment record before persisting.
  /// Returns #err with a human-readable message if invalid.
  public func validate(a : Attachment) : { #ok; #err : Text } {
    if (a.size > Types.MAX_FILE_SIZE) {
      return #err ("File exceeds maximum size of " # debug_show(Types.MAX_FILE_SIZE) # " bytes");
    };
    if (a.filename.size() == 0) {
      return #err "Filename cannot be empty";
    };
    #ok;
  };

  /// Add an attachment to a document's attachment list.
  /// Enforces MAX_DOC_ATTACHMENTS and MAX_FILE_SIZE.
  /// Returns the updated array or #err.
  public func addToDocument(
    current : [Attachment],
    attachment : Attachment,
  ) : { #ok : [Attachment]; #err : Text } {
    if (current.size() >= Types.MAX_DOC_ATTACHMENTS) {
      return #err ("Document already has the maximum of " # debug_show(Types.MAX_DOC_ATTACHMENTS) # " attachments");
    };
    switch (validate(attachment)) {
      case (#err msg) { #err msg };
      case (#ok) {
        #ok (Array.tabulate<Attachment>(current.size() + 1, func(i) {
          if (i < current.size()) current[i] else attachment
        }));
      };
    };
  };

  /// Remove an attachment by id from a document's attachment list.
  /// Returns the updated array or #err if not found.
  public func removeFromDocument(
    current : [Attachment],
    attachmentId : Text,
  ) : { #ok : [Attachment]; #err : Text } {
    let found = current.find(func(a) { a.id == attachmentId });
    switch (found) {
      case null { #err "Attachment not found" };
      case (?_) {
        #ok (current.filter(func(a) { a.id != attachmentId }));
      };
    };
  };

  /// Produce a default empty attachment list for backward-compatible documents
  /// that were created before the attachments field existed.
  public func defaultList() : [Attachment] {
    [];
  };
};
