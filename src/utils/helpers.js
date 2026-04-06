const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");

export const getMonthLabel = (dateStr) => {
  const d = new Date(dateStr);
  return MONTHS[d.getMonth()] + " " + String(d.getFullYear()).slice(2);
};

export const groupByMonth = (transactions) => {
  const map = {};
  transactions.forEach((t) => {
    const k = getMonthLabel(t.date);
    if (!map[k]) map[k] = { income: 0, expense: 0 };
    map[k][t.type] += t.amount;
  });
  return Object.entries(map).sort((a, b) => (a[0] < b[0] ? -1 : 1));
};

export const groupByCategory = (transactions) => {
  const map = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount;
    });
  return Object.entries(map).sort((a, b) => b[1] - a[1]);
};
