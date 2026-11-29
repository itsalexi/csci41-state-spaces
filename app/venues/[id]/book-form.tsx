"use client";

import Link from "next/link";
import { useActionState } from "react";
import Button from "@/components/button";
import FormBar from "@/components/form-bar";
import NumberStepper from "@/components/number-stepper";
import SelectField, { type Option } from "@/components/select-field";
import TimeRange from "@/components/time-range";
import type { Search } from "@/lib/search";
import { book } from "./actions";

export default function BookForm({
  venueId,
  customers,
  customerId,
  search,
  query,
}: {
  venueId: number;
  customers: Option[];
  customerId?: string;
  search: Search;
  query: string;
}) {
  const [state, action, pending] = useActionState(book, {});

  return (
    <div className="flex w-full flex-col items-center gap-3">
      {state.error && (
        <p role="alert" className="rounded-[28px] bg-ink px-7 py-3 text-center font-bold text-white">
          {state.error}{" "}
          <Link href={`/?${query}`} className="ml-2 underline underline-offset-4">
            Find another space
          </Link>
        </p>
      )}
      <FormBar key={JSON.stringify(state.values)} action={action} className="w-full max-w-[1200px] bg-white">
        <input type="hidden" name="venue" value={venueId} />
        <SelectField
          label="Customer"
          name="customer"
          placeholder="Pick one"
          defaultValue={state.values?.customer || customerId}
          options={customers}
        />
        <NumberStepper label="People" name="people" defaultValue={Number(state.values?.people) || search.people} />
        <TimeRange start={state.values?.start || search.start} end={state.values?.end || search.end} />
        <Button disabled={pending}>Reserve</Button>
      </FormBar>
      <Link href={`/customers/new?venue=${venueId}&${query}`} className="py-2 font-semibold underline underline-offset-4">
        New customer
      </Link>
    </div>
  );
}
