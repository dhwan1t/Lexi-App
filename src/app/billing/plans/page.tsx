// app/billing/plans/page.tsx
import { redirect } from "next/navigation";

export default function BillingPlansRedirect() {
  redirect("/plans");
  return null;
}

