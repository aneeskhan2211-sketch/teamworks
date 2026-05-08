function getInitials(name) {
  if (!name || !name.trim()) return "?";
  return name.trim().split(/\s+/).map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}
export {
  getInitials as g
};
