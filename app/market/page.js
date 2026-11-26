import { PageFrame } from "../../components/SiteShell";
import MarketClient from "./MarketClient";

export default function MarketPage() {
  return <PageFrame active="market"><MarketClient /></PageFrame>;
}
