import { redirect } from "next/navigation";

export const instant = false;

export default async function LegacyUnderRedirect({
  params,
}: {
  params: Promise<{ budget: string }>;
}) {
  const { budget } = await params;
  redirect(`/${budget}`);
}
