export interface ExpenseBar {
  date: string;
  expenses: number;
}

/** A longer range gets one bar per month: thousands of day bars froze the page. */
const MAX_DAY_BARS = 366;

export function toExpenseBars(days: ExpenseBar[]): {
  bars: ExpenseBar[];
  perMonth: boolean;
} {
  if (days.length <= MAX_DAY_BARS) return { bars: days, perMonth: false };
  const months = new Map<string, number>();
  for (const { date, expenses } of days) {
    const month = date.slice(0, 7);
    months.set(month, (months.get(month) ?? 0) + expenses);
  }
  return {
    bars: Array.from(months, ([month, expenses]) => ({
      date: `${month}-01`,
      expenses,
    })),
    perMonth: true,
  };
}

/** €750, €1.5k, -€2.25k: short, but never two equal labels on one axis. */
export function formatAxisAmount(value: number): string {
  const size = Math.abs(value);
  const amount =
    size >= 1000
      ? `${Number((size / 1000).toFixed(2))}k`
      : `${Math.round(size)}`;
  return `${value < 0 && amount !== '0' ? '-' : ''}€${amount}`;
}
