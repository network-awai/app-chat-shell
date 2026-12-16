import { describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { memoryStorage, renderYoro } from "./helpers.js";
import { createYoroEngine } from "../../src/runtime.js";
import { createTestHost } from "../../src/awai-osdk/host.js";

const toast = () => document.querySelector(".kit-toast")?.textContent ?? "";

async function withSample(opts: Parameters<typeof renderYoro>[0] = {}) {
  const r = renderYoro(opts);
  const user = userEvent.setup();
  await user.click(await screen.findByRole("button", { name: "例のチャットを入れて試す" }));
  await waitFor(() => expect(r.engine.view.list("Message").length === 5 ? "done" : toast()).toBe("done"));
  return { ...r, user };
}
const openSpace = async (user: ReturnType<typeof userEvent.setup>, name: RegExp) => {
  await user.click(await screen.findByRole("button", { name }));
  return screen.findByRole("form", { name: "メッセージを書く" });
};

describe("Yoro on the on-device OSDK runtime", () => {
  it("lists spaces with unread counts and clears them on open (unreadSpaces, mark-space-read)", async () => {
    const r = await withSample();
    expect(await screen.findByRole("button", { name: "読書会、未読 3 件" })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "家族、未読 1 件" })).toBeInTheDocument();
    await openSpace(r.user, /^読書会/);
    await waitFor(() => expect(Date.parse(r.engine.view.get("Member", "member-sample-me")!.lastReadAt as string)).toBeGreaterThan(Date.now() - 60_000));
    await r.user.click(screen.getByRole("button", { name: "戻る" }));
    expect(await screen.findByRole("button", { name: "読書会" })).toBeInTheDocument();
  });

  it("posts a message with mentions, reacts, edits, undoes and deletes it", async () => {
    const r = await withSample();
    const form = await openSpace(r.user, /^読書会/);
    await r.user.click(within(form).getByRole("button", { name: "@メンバー 1" }));
    await r.user.type(within(form).getByLabelText("メッセージ"), "土曜で大丈夫です");
    await r.user.click(within(form).getByRole("button", { name: "送る" }));
    await waitFor(() => expect(r.engine.view.list("Mention").filter((m) => m.mentionedMemberId === "member-sample-aoi")).toHaveLength(1));
    const mine = (await screen.findByText("土曜で大丈夫です")).closest("li")!;
    await r.user.click(within(mine).getByRole("button", { name: "@メンバー 1のメンションを外す" }));
    await waitFor(() => expect(r.engine.view.list("Mention").filter((m) => m.mentionedMemberId === "member-sample-aoi")).toHaveLength(0));
    await r.user.click(within(mine).getByRole("button", { name: "わたしのメッセージに反応" }));
    await r.user.click(within(mine).getByRole("button", { name: "🎉で反応" }));
    await waitFor(() => expect(within(mine).getByRole("button", { name: "🎉 1 人" })).toHaveAttribute("aria-pressed", "true"));
    await r.user.click(within(mine).getByRole("button", { name: "🎉 1 人" }));
    await waitFor(() => expect(within(mine).queryByRole("button", { name: "🎉 1 人" })).toBeNull());
    await r.user.click(within(mine).getByRole("button", { name: "直す" }));
    const box = within(mine).getByLabelText("メッセージを直す");
    await r.user.clear(box);
    await r.user.type(box, "土曜の午後で大丈夫です");
    await r.user.click(within(mine).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(r.engine.view.list("Message").find((m) => m.text === "土曜の午後で大丈夫です")).toMatchObject({ state: "edited" }));
    const edited = (await screen.findByText("土曜の午後で大丈夫です")).closest("li")!;
    await r.user.click(within(edited).getByRole("button", { name: "取り消す" }));
    await r.user.click(await within(edited).findByRole("button", { name: "記録から削除" }));
    await waitFor(() => expect(r.engine.view.list("Message")).toHaveLength(5));
  });

  it("opens a thread and replies; a new thread without replies can be deleted (threadMessages)", async () => {
    const r = await withSample();
    await openSpace(r.user, /^読書会/);
    await r.user.click(await screen.findByRole("button", { name: "返信 1 件" }));
    const thread = await screen.findByRole("list", { name: "スレッドのメッセージ" });
    await waitFor(() => expect(within(thread).getAllByRole("listitem")).toHaveLength(2));
    await r.user.type(screen.getByLabelText("スレッドに返信"), "賛成です");
    await r.user.click(screen.getByRole("button", { name: "送る" }));
    await waitFor(() => expect(within(thread).getAllByRole("listitem")).toHaveLength(3));
    expect(r.engine.view.list("Message").find((m) => m.text === "賛成です")).toMatchObject({ threadId: "thread-sample-1" });
    await r.user.click(screen.getByRole("button", { name: "戻る" }));
    const top = (await screen.findByText("来月の本を決めましょう。候補があれば教えてください。")).closest("li")!;
    await r.user.click(within(top).getByRole("button", { name: "スレッドで返信" }));
    await r.user.click(await screen.findByRole("button", { name: "返信のないスレッドを削除" }));
    await waitFor(() => expect(r.engine.view.list("Thread")).toHaveLength(1));
  });

  it("shows mentions of me and finds messages (mentionsOfMe, searchMessages)", async () => {
    const r = await withSample();
    await r.user.click(screen.getByRole("link", { name: "メンション" }));
    expect(await screen.findByText("次回は土曜の午後で大丈夫ですか？")).toBeInTheDocument();
    await r.user.click(screen.getByRole("link", { name: "検索" }));
    await r.user.type(screen.getByLabelText("メッセージを検索"), "カレー");
    const results = await screen.findByRole("list", { name: "検索結果" });
    await waitFor(() => expect(within(results).getAllByRole("button")).toHaveLength(1));
    await r.user.click(within(results).getByRole("button"));
    expect(await screen.findByText("今日の夕ごはんはカレーです。")).toBeInTheDocument();
  });

  it("adds members from renrakusaki, inviting outside people only with consent (spaceMembers, add-member)", async () => {
    const r = await withSample();
    await openSpace(r.user, /^読書会/);
    await r.user.click(screen.getByRole("button", { name: "メンバー" }));
    const dlg = await screen.findByRole("dialog", { name: "メンバー" });
    await waitFor(() => expect(within(within(dlg).getByRole("list", { name: "メンバーの一覧" })).getAllByRole("listitem")).toHaveLength(3));
    await r.user.click(within(dlg).getByRole("button", { name: "連絡先から入れる" }));
    const notice = await screen.findByRole("dialog", { name: "メンバーに入れる" });
    await r.user.click(within(notice).getByRole("button", { name: "同意して進める" }));
    await waitFor(() => expect(r.engine.view.list("Member").find((m) => m.personId === "person-test-hinata")).toMatchObject({ state: "joined", consentScope: "notice-record" }));
    await r.user.click(await within(dlg).findByRole("button", { name: "メンバー 3を連絡先アプリで見る" }));
    expect(r.host.opened.at(-1)).toEqual({ app: "renrakusaki", objectType: "Person", primaryKey: "person-test-hinata" });
    await r.user.click(within(dlg).getByRole("button", { name: "メンバー 3を管理者にする" }));
    await waitFor(() => expect(r.engine.view.list("Member").find((m) => m.personId === "person-test-hinata")).toMatchObject({ role: "manager" }));
    await r.user.click(within(dlg).getByRole("button", { name: "メンバー 3を外す" }));
    await r.user.click(await within(dlg).findByRole("button", { name: "メンバー 3の記録を削除" }));
    await waitFor(() => expect(r.engine.view.list("Member").some((m) => m.personId === "person-test-hinata")).toBe(false));
    await r.user.selectOptions(within(dlg).getByLabelText("わたしへの通知"), "mentions");
    await waitFor(() => expect(r.engine.view.get("Member", "member-sample-me")).toMatchObject({ notificationLevel: "mentions" }));
    // Outside people need the space setting, then explicit consent.
    await r.user.click(within(dlg).getByRole("button", { name: "閉じる" }));
    await r.user.click(screen.getByRole("button", { name: "設定" }));
    const settings = await screen.findByRole("dialog", { name: "スペースの設定" });
    await r.user.click(within(settings).getByLabelText("外部の人も入れられる"));
    await waitFor(() => expect(r.engine.view.get("Space", "space-sample-dokusho")).toMatchObject({ externalMembersAllowed: true }));
    await r.user.click(within(settings).getByRole("button", { name: "閉じる" }));
    await r.user.click(screen.getByRole("button", { name: "メンバー" }));
    const dlg2 = await screen.findByRole("dialog", { name: "メンバー" });
    await r.user.selectOptions(within(dlg2).getByLabelText("入れる人の範囲"), "external-link");
    await r.user.click(within(dlg2).getByRole("button", { name: "連絡先から入れる" }));
    const consent = await screen.findByRole("dialog", { name: "外部の人を招待する" });
    expect(within(consent).getByRole("button", { name: "同意して進める" })).toBeDisabled();
    await r.user.click(within(consent).getByLabelText("内容を確かめ、この1回に同意します"));
    await r.user.click(within(consent).getByRole("button", { name: "同意して進める" }));
    await waitFor(() => expect(r.engine.view.list("Member").find((m) => m.personId === "person-test-hinata")).toMatchObject({ state: "invited", audience: "external-link", consentScope: "explicit-per-operation" }));
  });

  it("creates a space, renames it, archives (read-only), refuses deleting a space with members, unarchives", async () => {
    const r = renderYoro();
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "＋ 新しいチャット" }));
    const dlg = await screen.findByRole("dialog", { name: "新しいチャット" });
    await user.type(within(dlg).getByLabelText("名前"), "散歩の会");
    await user.click(within(dlg).getByRole("button", { name: "作る" }));
    await screen.findByRole("form", { name: "メッセージを書く" });
    const id = r.engine.view.list("Space")[0]!.spaceId as string;
    expect(r.engine.view.list("Member")).toEqual([expect.objectContaining({ personId: "person-watashi", role: "manager", state: "joined" })]);
    await user.click(screen.getByRole("button", { name: "設定" }));
    const settings = await screen.findByRole("dialog", { name: "スペースの設定" });
    await user.clear(within(settings).getByLabelText("名前"));
    await user.type(within(settings).getByLabelText("名前"), "朝の散歩の会");
    await user.click(within(settings).getByRole("button", { name: "保存" }));
    await waitFor(() => expect(r.engine.view.get("Space", id)).toMatchObject({ displayName: "朝の散歩の会" }));
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "スペースの設定" })).toBeNull());
    await user.click(screen.getByRole("button", { name: "設定" }));
    await user.click(within(await screen.findByRole("dialog", { name: "スペースの設定" })).getByRole("button", { name: "アーカイブする" }));
    await waitFor(() => expect(r.engine.view.get("Space", id)?.state === "archived" ? "archived" : toast()).toBe("archived"));
    await waitFor(() => expect(screen.queryByRole("form", { name: "メッセージを書く" })).toBeNull());
    await user.click(await screen.findByRole("button", { name: "スペースを削除" }));
    await waitFor(() => expect(toast()).toBe("メンバーが残っているスペースは削除できません。"));
    await user.click(screen.getByRole("button", { name: "アーカイブから戻す" }));
    await waitFor(() => expect(r.engine.view.get("Space", id)).toMatchObject({ state: "active" }));
  });

  it("joins a space it was invited to (update-member) and opens a space another app asked for", async () => {
    const storage = memoryStorage();
    const e = createYoroEngine({ storage });
    const t = new Date(Date.now() - 60_000).toISOString();
    await e.execute("create-space", { spaceId: "space-test-invite", spaceType: "space", displayName: "招待テスト", threaded: true, externalMembersAllowed: true, createdByHandle: "someone", createdAt: t });
    await e.execute("add-member", { memberId: "member-test-me", spaceId: "space-test-invite", memberKind: "human", personId: "person-watashi", role: "member", state: "invited", audience: "owned-org", actorKind: "human", ownerConfirmed: false, invitedByHandle: "someone", createdAt: t });
    const r = renderYoro({ storage, host: createTestHost({ incoming: { objectType: "Space", primaryKey: "space-test-invite" } }) });
    const user = userEvent.setup();
    await user.click(await screen.findByRole("button", { name: "参加する" }));
    await waitFor(() => expect(r.engine.view.get("Member", "member-test-me")).toMatchObject({ state: "joined" }));
    expect(await screen.findByRole("form", { name: "メッセージを書く" })).toBeInTheDocument();
    const again = createYoroEngine({ storage });
    expect(again.refusedOnReplay).toEqual([]);
    await expect(again.fetch("https://example.com/")).rejects.toThrow(/EGRESS_REJECTED/);
  });
});
