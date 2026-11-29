import { customerName, formatDate } from "@/lib/format";
import type { Customer } from "@/lib/repository";

export default function CustomerFacts({ customer }: { customer: Customer }) {
  const facts = [
    ["Customer", customerName(customer)],
    ["Birth date", formatDate(customer.customer_birthdate, "long")],
    ["Location", customer.customer_location],
  ];

  return (
    <dl className="my-8 grid gap-6 sm:grid-cols-3">
      {facts.map(([name, value]) => (
        <div key={name}>
          <dt className="text-muted">{name}</dt>
          <dd className="text-xl font-bold tracking-tight">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
