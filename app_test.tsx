// @vitest-environment jsdom
import { loadPluginApp, renderSlot } from "@get-bb/plugin-sdk/testing/app";
import { cleanup, fireEvent, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ClearButton } from "./app";
import { ICONS } from "./icons";

afterEach(cleanup);
const props = { threadId: "thr_1", projectId: "prj_1", isCompactViewport: false };
const button = () => screen.getByRole("button", { name: "Clear context" });
const firstPath = () => button().querySelector("path")!.getAttribute("d");
const d = (body: string) => /d="([^"]+)"/.exec(body)![1];

it("registers only the header Clear button", async () => {
  const app = await loadPluginApp(() => import("./app"));
  expect(app.threadHeaderActions).toEqual([{ id: "clear", title: "Clear context", component: ClearButton }]);
});

it("shows the Clear label when there is room, icon only when compact", () => {
  renderSlot({ component: ClearButton }, props);
  expect(button().textContent).toBe("Clear");
  cleanup();
  renderSlot({ component: ClearButton }, { ...props, isCompactViewport: true });
  expect(button().textContent).toBe("");
});

it("draws the icon picked in settings, Message X by default or when unknown", () => {
  renderSlot({ component: ClearButton }, props, { settings: { icon: "wind" } });
  expect(firstPath()).toBe(d(ICONS.wind));
  cleanup();
  renderSlot({ component: ClearButton }, props, { settings: { icon: "eraser" } });
  expect(firstPath()).toBe(d(ICONS.eraser));
  cleanup();
  renderSlot({ component: ClearButton }, props);
  expect(firstPath()).toBe(d(ICONS["message-square-x"]));
  cleanup();
  renderSlot({ component: ClearButton }, props, { settings: { icon: "nope" } });
  expect(firstPath()).toBe(d(ICONS["message-square-x"]));
});

it("clears the thread's context on click", async () => {
  const clearContext = vi.fn(async () => ({ ok: true }));
  renderSlot({ component: ClearButton }, props, { sdk: { threads: { clearContext } } as never });
  fireEvent.click(button());
  await waitFor(() => expect(clearContext).toHaveBeenCalledWith({ threadId: "thr_1" }));
});
