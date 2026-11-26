import type { Customer } from "@/lib/repository";

export function customerName(c: Customer) {
  const initial = c.customer_middle_initial ? ` ${c.customer_middle_initial}.` : "";
  return `${c.customer_last_name}, ${c.customer_first_name}${initial}`;
}

export function agentName(a: { agent_first_name: string; agent_last_name: string }) {
  return `${a.agent_first_name} ${a.agent_last_name}`;
}

export function formatDate(value: string, month: "short" | "long" = "short") {
  return new Date(value).toLocaleDateString("en-US", { timeZone: "UTC", month, day: "numeric", year: "numeric" });
}

export function formatDateTime(value: string) {
  return new Date(`${value.replace(" ", "T")}Z`).toLocaleString("en-US", {
    timeZone: "UTC",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}
