export const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString("he-IL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const formatHours = (start, end) => {
  const fmt = (dt) =>
    new Date(dt).toLocaleTimeString("he-IL", {
      hour: "2-digit",
      minute: "2-digit",
    });
  return `${fmt(start)}–${fmt(end)}`;
};
