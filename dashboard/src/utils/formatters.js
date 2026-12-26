export const formatAmount = (value) => {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "0.00";
  return num.toFixed(2);
};

export const formatCurrency = (value) => {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "$0.00";
  return `${num < 0 ? "-" : ""}$${Math.abs(num).toFixed(2)}`;
};

export const formatPercent = (value, signed = false) => {
  const num = Number(value ?? 0);
  if (!Number.isFinite(num)) return "0.00%";
  const formatted = Math.abs(num).toFixed(2);

  if (!signed) {
    return `${num < 0 ? "-" : ""}${formatted}%`;
  }

  return `${num >= 0 ? "+" : "-"}${formatted}%`;
};
