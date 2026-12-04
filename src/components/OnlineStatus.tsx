import { useOnlineStatus } from "../hooks/useOnlineStatus.ts";

export function OnlineStatus() {
  const online = useOnlineStatus();
  return <span className={`badge ${online ? "on" : "off"}`}>{online ? "🟢 Online" : "🔴 Offline"}</span>;
}