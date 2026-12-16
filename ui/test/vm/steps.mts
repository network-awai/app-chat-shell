// Main flows of this app for the Awai OS VM walkthrough (test/vm/walkthrough.mts).
export type Step = { name: string; shot?: string; timeoutMs?: number; pick?: "first" | "last"; front?: string } & (
  | { tap: string | RegExp }
  | { see: string | RegExp }
  | { text: string }
  | { key: number }
  | { swipe: "up" | "down" }
  | { intent: { objectType: string; primaryKey: string; draft?: Record<string, string | number | boolean> } }
  | { wait: number }
);

export const APP = { wamei: "yoro", packageId: "network.awai.yoro", ready: "まだチャットはありません" } as const;

export const STEPS: Step[] = [
  { name: "spaces, empty", see: "まだチャットはありません", shot: "empty" },
  { name: "synthetic sample data", tap: "例のチャットを入れて試す" },
  { name: "spaces with unread counts (unreadSpaces)", see: "読書会、未読 3 件", timeoutMs: 30000, shot: "spaces-unread" },
  { name: "open a space (mark-space-read)", tap: "読書会、未読 3 件", shot: "space" },
  { name: "react to a message", tap: /のメッセージに反応$/ },
  { name: "pick a reaction", tap: "🎉で反応", wait: 1200, shot: "reaction" },
  { name: "mention a member", tap: "@メンバー 1" },
  { name: "write a message", tap: "メッセージ" },
  { name: "type", text: "See you on Saturday" },
  { name: "send it", tap: "送る", wait: 1500, shot: "sent-with-mention" },
  { name: "open the thread (threadMessages)", tap: "返信 1 件", shot: "thread" },
  { name: "back to the space", tap: "戻る" },
  { name: "members (spaceMembers)", tap: "メンバー", shot: "members" },
  { name: "close members", tap: "閉じる" },
  { name: "space settings", tap: "設定", shot: "settings" },
  { name: "close settings", tap: "閉じる" },
  { name: "back to the list", tap: "戻る", wait: 1200, shot: "spaces-read" },
  { name: "mentions of me (mentionsOfMe)", tap: "メンション", pick: "last", shot: "mentions" },
  { name: "search (searchMessages)", tap: "検索", pick: "last" },
  { name: "search field", tap: "メッセージを検索" },
  { name: "type a search", text: "Saturday" },
  { name: "search results", wait: 1500, shot: "search" },
];
