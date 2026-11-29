"use server";

import { redirect } from "next/navigation";
import { createCustomer } from "@/lib/repository";

export type CustomerState = { error?: string; values?: Record<string, string> };

export async function addCustomer(_prev: CustomerState, formData: FormData): Promise<CustomerState> {
  const read = (name: string) => String(formData.get(name) ?? "").trim();
  const values = {
    firstName: read("firstName"),
    middleInitial: read("middleInitial"),
    lastName: read("lastName"),
    birthdate: read("birthdate"),
    location: read("location"),
  };

  if (!values.firstName || !values.lastName || !values.birthdate || !values.location) {
    return { error: "Only the middle initial can be blank.", values };
  }
  if (values.birthdate > new Date().toISOString().slice(0, 10)) {
    return { error: "Birth date can't be in the future.", values };
  }

  const customerId = await createCustomer({
    customer_first_name: values.firstName,
    customer_middle_initial: values.middleInitial || null,
    customer_last_name: values.lastName,
    customer_birthdate: values.birthdate,
    customer_location: values.location,
  });
  redirect(`/venues/${read("venue")}?${read("query")}&customer=${customerId}`);
}
