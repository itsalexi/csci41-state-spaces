"use client";

import { useActionState } from "react";
import Button from "@/components/button";
import DateField from "@/components/date-field";
import TextField from "@/components/text-field";
import { addCustomer } from "./actions";

export default function CustomerForm({ venueId, query }: { venueId: string; query: string }) {
  const [state, action, pending] = useActionState(addCustomer, {});
  const v = state.values;

  return (
    <form
      key={JSON.stringify(v)}
      action={action}
      className="grid max-w-[820px] gap-3.5 sm:grid-cols-2 [&>.field-box]:bg-soft"
    >
      <input type="hidden" name="venue" value={venueId} />
      <input type="hidden" name="query" value={query} />
      <TextField label="First name" name="firstName" required maxLength={50} defaultValue={v?.firstName} />
      <TextField label="Middle initial" name="middleInitial" maxLength={3} defaultValue={v?.middleInitial} />
      <TextField label="Last name" name="lastName" required maxLength={50} defaultValue={v?.lastName} />
      <DateField label="Birth date" name="birthdate" defaultValue={v?.birthdate} />
      <TextField label="Location" name="location" required maxLength={100} defaultValue={v?.location} />
      {state.error && (
        <p role="alert" className="rounded-[28px] bg-ink px-7 py-4 font-bold text-white sm:col-span-2">
          {state.error}
        </p>
      )}
      <div className="pt-3 sm:col-span-2">
        <Button disabled={pending}>Continue</Button>
      </div>
    </form>
  );
}
