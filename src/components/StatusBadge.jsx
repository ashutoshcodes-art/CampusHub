export function badgeTone(value) {
  if (value === "Resolved" || value === "found") {
    return "emerald";
  }

  if (value === "In Progress") {
    return "blue";
  }

  if (value === "High") {
    return "red";
  }

  return "amber";
}

export default function StatusBadge({ children }) {
  return (
    <span className={`badge badge-${badgeTone(children)}`}>
      {children}
    </span>
  );
}