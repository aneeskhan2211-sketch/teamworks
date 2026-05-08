module {
  /// A file attachment stored on ICP.
  /// `hash` is the content-addressable identifier (e.g. SHA-256 hex string).
  /// `size` is the file byte length. Backend enforces max 10_485_760 bytes per file.
  public type Attachment = {
    id       : Text;
    filename : Text;
    hash     : Text;
    size     : Nat;
    mimeType : Text;
    uploadedAt : Int;
  };

  /// Maximum number of attachments allowed per Document.
  public let MAX_DOC_ATTACHMENTS : Nat = 5;

  /// Maximum file size in bytes (10 MB).
  public let MAX_FILE_SIZE : Nat = 10_485_760;
};
