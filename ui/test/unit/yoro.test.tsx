import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { YoroScreen, type ScreenState } from "../../src/YoroScreen.js";
import { ARCHIVE_SELECTOR, createArchiveBroker } from "../../src/consent.js";
import { renderYoro } from "./helpers.js";

const labels: Record<ScreenState, string> = {
  loading: "チャットを読み込んでいます。",
  empty: "チャットはまだありません。",
  denied: "チャットを表示できません。",
  error: "チャットを読み込めませんでした。",
  stale: "チャットが古い可能性があります。",
  unknown: "チャットの状態を確認できません。",
};

afterEach(cleanup);

describe("YoroScreen", () => {
  it.each(Object.entries(labels) as Array<[ScreenState, string]>)("renders %s distinctly", (state, label) => {
    render(<YoroScreen forcedState={state} />);
    expect(screen.getByRole("heading", { name: label })).toBeInTheDocument();
    expect(screen.getByText(state)).toBeInTheDocument();
  });

  it("does not show zero for an unconfirmed state", () => {
    render(<YoroScreen forcedState="unknown" />);
    expect(screen.queryByText(/0 件|0件/)).not.toBeInTheDocument();
  });

  it("renders through OsdkProvider and creates a space with VALIDATE_ONLY before apply", async () => {
    const r = renderYoro();
    const validate = vi.spyOn(r.engine, "validate");
    const user = userEvent.setup();
    expect(await screen.findByRole("heading", { name: "スペースとチャット" })).toBeTruthy();
    await user.click(await screen.findByRole("button", { name: "新しいチャット" }));
    await user.type(screen.getByLabelText("名前"), "読書会");
    await user.click(screen.getByRole("button", { name: "作る" }));
    await waitFor(() => expect(r.engine.view.list("Space")).toHaveLength(1));
    expect(r.engine.view.list("Space")[0]).toMatchObject({ displayName: "読書会", spaceType: "space", spaceState: "active" });
    expect(validate).toHaveBeenCalledWith("create-space", expect.objectContaining({ spaceId: expect.any(String), displayName: "読書会" }));
    expect(await screen.findByRole("button", { name: /読書会/ })).toBeInTheDocument();
  });

  it("declares archive consent through the canonical runtime broker", () => {
    const operation = createArchiveBroker(async () => ({ archived: true })).operations[0] as { consent: string; endpoint: { "browser-action": string } };
    expect(ARCHIVE_SELECTOR).toMatchObject({ capability: "awai.yoro.archive", service: "user-selected-space", operation: "archive-space" });
    expect(operation.consent).toBe("each-operation");
    expect(operation.endpoint["browser-action"]).toBe("archive");
  });
});
