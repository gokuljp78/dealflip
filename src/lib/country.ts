import { cookies } from "next/headers";
import { getMarketConfig, type MarketConfig } from "@/config/site";

export async function getServerMarket(): Promise<MarketConfig> {
  const cookieStore = await cookies();
  const code = cookieStore.get("country")?.value;
  return getMarketConfig(code);
}
