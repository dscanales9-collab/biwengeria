const BASE = "https://api.biwenger.com/v2";
const posMap: Record<number, string> = { 1:"PT", 2:"DF", 3:"MC", 4:"DL" };
const statusMap: Record<string, string> = { ok:"fit", injured:"injured", doubtful:"doubtful", suspended:"suspended" };

export interface Player {
  id: number; name: string; pos: string; price: number;
  avgPts: number; status: string; team: string;
  lastFive: number[]; flag?: string;
}

export async function fetchSquad(token: string) {
  const clean = token.replace(/^Bearer\s+/i,"").trim();
  const res = await fetch(BASE + "/user?fields=squad,lineup,money", {
    headers: { "X-Session-Token": clean, "Accept":"application/json",
      "Origin":"https://biwenger.as.com", "Referer":"https://biwenger.as.com/" }
  });
  if (!res.ok) throw new Error(String(res.status));
  const data = await res.json();
  const raw = data.data?.squad || [];
  return {
    players: raw.map((p: any): Player => ({
      id: p.id, name: p.name,
      pos: posMap[p.position] || "MC",
      price: p.price || 0,
      avgPts: p.played ? Math.round((p.points/p.played)*10)/10 : 0,
      status: statusMap[p.status] || "fit",
      team: p.team?.name || "",
      lastFive: Array.isArray(p.fitness) ? p.fitness.slice(0,5) : [],
    })),
    money: data.data?.money || 0,
  };
}