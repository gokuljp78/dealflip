import { notFound, redirect } from "next/navigation";

export const instant = false;

export default async function ShortBudgetRedirect({
  params,
}: {
  params: Promise<{ budget: string }>;
}) {
  const { budget } = await params;
  if (!/^\d+$/.test(budget)) {
    notFound();
  }
  redirect(`/under/${budget}`);
}
